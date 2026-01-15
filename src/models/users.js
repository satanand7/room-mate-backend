import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        // required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    phone: {
        type: String,
        // required: true,
        // unique: true,
    },
    password: {
        type: String,
        // required: true,
    },
    passwordResetToken: {
        type: String,
        default: null,
    },
    passwordResetExpires: {
        type: Date,
        default: null,
    },
    userDetails: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UserDetails',
        default: null,
    },
    isVerified: {
        type: Boolean,
        default: false, // Indicates if the user's email is verified
    },
    verificationToken: {
        type: String,
        default: null, // Token for email verification
    },
    verificationExpires: {
        type: Date,
        default: null, // Expiration time for the verification token    
    }

},
    { timestamps: true }
);

// ✅ Add virtual field for active sessions
userSchema.virtual('activeSessions', {
  ref: 'RefreshToken',
  localField: '_id',
  foreignField: 'user',
});

export default mongoose.model("User", userSchema);