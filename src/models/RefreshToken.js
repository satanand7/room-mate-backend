import mongoose from "mongoose";

const refreshTokenSchema = new mongoose.Schema({
  token: { type: String, required: true },
  accessToken: { type: String, required: true }, // Optional: store access token for reference
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  deviceInfo: {
    ip: String,
    userAgent: String,
    device: String, // Optional parsed device name
    browser: String,
    os: String,
    language: String, // Optional parsed language
  },
  expiresAt: { type: Date, required: true },
}, { timestamps: true });

// 👇 TTL Index: Delete doc when expiresAt <= now
refreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });


export default mongoose.model('RefreshToken', refreshTokenSchema);