import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
  street: { type: String, required: true },
  city:   { type: String, required: true },
  state:  { type: String, required: true },
  zip:    { type: String, required: true }
}, { _id: false }); // prevent auto `_id` for sub-doc


const userSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    alternetPhone: {
        type: String,
        required: true,
    },
    primaryAddress: addressSchema,
    currentAddress: addressSchema,
    currentLocation: {
        type: String,
        required: true, // e.g., "New York, NY"
    },
    publicProfile: {
        type: Boolean,
        default: false,
    },
    linkedIn: {
        type: String,
        required: true,
    },
    github: {
        type: String,
        required: true,
    },
    twitter: {
        type: String,
        required: true,
    },
}, { timestamps: true });

export default mongoose.model("UserDetails", userSchema);