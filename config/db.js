import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "dns";

dotenv.config();

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      family: 4,
    });

    const db = mongoose.connection.db;
    console.log("Connected DB name:", db.databaseName);
    const collections = await db.listCollections().toArray();
    console.log("Collections:", collections.map(c => c.name));

    console.log("MongoDB Connected ✅");
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

export default connectDB;