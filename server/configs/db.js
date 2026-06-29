import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connected ");
  } catch (error) {
    console.error("❌ Connection error :", error);
    console.warn("⚠️ Continuing without a database connection.");
  }
};

export default connectDB;