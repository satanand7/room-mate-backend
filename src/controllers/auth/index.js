import { Users, RefreshToken } from "../../models/index.js";
import { compareDeviceInfo } from "../../utils/deviceUtils.js";
import { createHash, verifyHash } from "../../utils/hash.js";
import logger from "../../utils/logger.js";
import { decodeToken, generateAccessToken, generateRefreshToken } from "../../utils/token.js";

export const registerUser = async (req, res, next) => {
    try {
        // Logic for registering a new user
        const { password, email, phone, name } = req.validatedBody;
        const hashedPassword = await createHash(password); // Hash the password before saving

        const existingUser = await Users.findOne({ email });
        if (existingUser) {
            return res.sendResponse(400, "User with this email already exists");

        }
        const user = new Users({
            name,
            email,
            phone,
            password: hashedPassword, // Store the hashed password
        });

        await user.save();


        res.status(201).send("User registered successfully");
    } catch (error) {
        next(error); // Pass the error to the global error handler
    }
}


export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Validate user credentials and log in the user
        const user = await Users.findOne({ email });
        if (!user) {
            return res.sendResponse(401, "User not found");
        }
        const isPasswordValid = await verifyHash(password, user.password);
        if (!isPasswordValid) {
            return res.sendResponse(401, "Invalid password");
        }
        // Here you would typically generate a JWT token and send it back to the client
        const token = generateAccessToken(user);
        if (!token) {
            return res.sendResponse(500, "Unable to generate token");
        }
        const refreshToken = generateRefreshToken(user); // Generate a refresh token

        await RefreshToken.create({
            accessToken: token,
            token: refreshToken,
            user: user._id,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
            deviceInfo: req.deviceInfo, // Store device info from middleware
        });

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // only on HTTPS, // set to true if using HTTPS
            sameSite: 'Strict', // or 'None' for cross-domain, plus secure: true
            path: '/api/auth/refresh-token', // limit cookie usage
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        return res.sendResponse(200, "User logged in successfully", { token, user: { id: user._id, email: user.email, name: user.name } });
    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).send("Internal Server Error");
    }
}

export const refreshToken = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;
        if (!token) {
            return res.sendResponse(400, "Refresh token missings", { token: req.cookies, user: null });
        }
        // Get token from db
        const existingToken = await RefreshToken.findOne({ token });
        if (!existingToken) {
            return res.sendResponse(401, "Invalid token");
        }
        const decoded = decodeToken(token);
        if (!decoded) {
            return res.sendResponse(401, "Invalid token");
        }
        const isDeviceInfoMatch = compareDeviceInfo(req.deviceInfo, existingToken.deviceInfo);
        if (!isDeviceInfoMatch) {
            // need to inform user about device mismatch
            await RefreshToken.deleteOne({ _id: existingToken._id }); // Optionally delete the token
            logger.error(`Device info mismatch for token: ${existingToken.token}`, {
                userId: decoded.id,
                deviceInfo: req.deviceInfo,
                storedDeviceInfo: existingToken.deviceInfo,
            });
            // TODO You can also log this event or notify the user 
            // For now, just return an error response
            return res.sendResponse(403, "Invalid token");
        }
        const user = await Users.findById(decoded.id);
        if (!user) {
            return res.sendResponse(404, "User not found");
        }
        const newToken = generateAccessToken(user);
        const newRefreshToken = generateRefreshToken(user);
    
        if (!newToken || !newRefreshToken) {
            return res.sendResponse(500, "Unable to generate new tokens");
        }
        // Update the existing refresh token in the database
        existingToken.token = newRefreshToken;
        existingToken.accessToken = newToken;
        existingToken.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
        await existingToken.save();

        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // only on HTTPS, // set to true if using HTTPS
            sameSite: 'Strict', // or 'None' for cross-domain, plus secure: true
            path: '/api/auth/refresh-token', // limit cookie usage
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });
        // Return the new token and refresh token
        res.sendResponse(200, "Token refreshed successfully", { token: newToken, user: { id: user._id, email: user.email, name: user.name } });
    } catch (error) {
        console.error("Error refreshing token:", error);
        res.status(500).send("Internal Server Error");
    }
}

export const logoutUser = async (req, res) => {
    try {
        const { token } = req.refreshToken || {};  // refresh token from the request body
        if (!token) {
            return res.sendResponse(401, "Token is required");
        }
        // Delete the refresh token from the database
        await RefreshToken.deleteOne({ token });
        
        
        res.sendResponse(200, "User logged out successfully");
    } catch (error) {
        console.error("Error logging out user:", error);
        res.status(500).send("Internal Server Error");
    }
}


export const activeSessions = async (req, res) => {
    try {
        const userId = req.user.id; // Assuming user ID is available in req.user
        const user = await Users.findById(userId).populate({path: 'activeSessions', select: '-token'});
        if (!user) {
            return res.sendResponse(404, "User not found");
        }
        const activeSessions = user.activeSessions.map(session => ({
            token: session.token,
            deviceInfo: session.deviceInfo,
            expiresAt: session.expiresAt,
            createdAt: session.createdAt,
        }));
        res.sendResponse(200, "Active sessions retrieved successfully", { activeSessions });
    } catch (error) {
        console.error("Error retrieving active sessions:", error);
        res.status(500).send("Internal Server Error");
    }
}

export const whoami = async (req, res) => {
    try {
        const user = req.user; // Assuming user is set in authMiddleware
        if (!user) {
            return res.sendResponse(401, "Unauthorized");
        }
        const userWithoutPassword = await Users.findById(user.id).select('_id name email phone createdAt updatedAt');
        if (!userWithoutPassword) {
            return res.sendResponse(404, "User not found");
        }
        // Return user information without password
        res.sendResponse(200, "User information retrieved successfully", userWithoutPassword);
    } catch (error) {
        console.error("Error retrieving user information:", error);
        res.status(500).send("Internal Server Error");
    }
}