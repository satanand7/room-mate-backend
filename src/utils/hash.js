// utils/hash.js
import bcrypt from 'bcrypt';

const SALT_ROUNDS = process.env.SALT_ROUNDS ? parseInt(process.env.SALT_ROUNDS, 10) : 10; // Default to 10 if not set
console.log("SALT_ROUNDS:", SALT_ROUNDS);
/**
 * Hash a plain password
 * @param {string} password
 * @returns {Promise<string>} hashed password
 */
export const createHash = async (password) => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

/**
 * Compare a plain password with a hashed password
 * @param {string} password
 * @param {string} hashedPassword
 * @returns {Promise<boolean>}
 */
export const verifyHash = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};
