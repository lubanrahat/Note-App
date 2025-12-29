import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

let isConneted = false;

const connectDB = async () => {
  if (isConneted) {
    console.log("Mongodb is already connected");
    return;
  }
  try {
    const db = await mongoose.connect(MONGODB_URI);
    isConneted = db.connections[0].reasyState === 1;
    console.log("MongoDB connected successfully ✅");
  } catch (error) {
    console.error("Error mongodb connecting ❌", error);
    throw error;
  }
};

export default connectDB;
