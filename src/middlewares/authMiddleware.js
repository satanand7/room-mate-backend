import RefreshToken from "../models/RefreshToken.js";
import { decodeToken } from "../utils/token.js";
/**
 * Verify the Bearer token in the Authorization header.
 *
 * @param {object} req - The Express request object
 * @param {object} res - The Express response object
 * @param {function} next - The next middleware function in the stack
 */
const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.sendResponse(401, "Authorization header is missing or invalid");
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = decodeToken(token);

    if (!decoded) {
      return res.sendResponse(401, "Invalid token");
    }
    const refreshToken = await RefreshToken.findOne({ accessToken: token });
    req.user = decoded; // attach user data to request
    req.refreshToken = refreshToken ; // attach refresh token to request if needed
    next();
  } catch (err) {
    next(err); // pass the error to the global error handler
  }
};


export default authMiddleware;