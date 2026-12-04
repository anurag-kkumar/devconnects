
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const URL = process.env.MONGO_URI;

const database = async () => {
  try {
    if (!URL) {
      throw new Error("MONGO_URI is missing in .env file");
    }

    await mongoose.connect(URL);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

export default database;
