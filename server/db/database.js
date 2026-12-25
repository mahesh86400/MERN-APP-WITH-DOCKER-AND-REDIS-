import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("connected to database DB");
  } catch (error) {
    console.log("mongodb connection failed", error.message)
    process.exit(1)
  }
};

export default connectDB;
