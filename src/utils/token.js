import jwt from 'jsonwebtoken';

/**
 * Generates a JSON Web Token (JWT) for a given user
 * @param {Object} user - The user object
 * @param {string} [expiresIn='15m'] - The expiration time for the token
 * @returns {string} The generated JWT
 */
export const generateAccessToken = (user, expiresIn = '15m') => {
    const payload = {
        id: user._id,
        email: user.email,
        name: user.name,
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
    return token;
}

/**
 * Generates a refresh token for a user
 * @param {Object} payload - The payload object containing user details
 * @param {string} [expiresIn='7d'] - The expiration time for the token
 * @returns {string} The generated refresh token
 */
export const generateRefreshToken = (user, expiresIn = '7d') => {
    const payload = {
        id: user._id,
        email: user.email,
        name: user.name,
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
    return token;
};

/**
 * Verifies the provided JSON Web Token (JWT) using the secret key.
 * @param {string} token - The JWT to be verified.
 * @returns {Object} The decoded payload if the token is valid.
 * @throws {Error} If the token is invalid.
 */
export const verifyAccessToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        throw new Error('Invalid token');
    }
};
/**
 * Decodes a JSON Web Token (JWT) to extract the payload.
 * @param {string} token - The JWT to be decoded.
 * @returns {Object} The decoded payload if the token is valid.
 * @throws {Error} If the token is invalid.
 */
export const decodeToken = (token) => {
    try {
        return jwt.decode(token);
    } catch (error) {
        throw new Error('Invalid token');
    }
}

/**
 * Verifies the provided refresh token using the secret key.
 * @param {string} token - The refresh token to be verified.
 * @returns {Object} The decoded payload if the token is valid.
 * @throws {Error} If the token is invalid.
 */
export const verifyRefreshToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        throw new Error('Invalid token');
    }
};

