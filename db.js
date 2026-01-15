import mongoose from "mongoose";


const connectToDatabase = async () => {
    console.log('Connecting to MongoDB Database...');

    try {
        console.log("Connecting to MongoDB Database...");
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB Database successfully");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
};


export default connectToDatabase;