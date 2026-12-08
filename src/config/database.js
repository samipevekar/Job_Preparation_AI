import mongoose from "mongoose";
import dns from 'dns'
dns.setServers(["8.8.8.8", "8.8.4.4"]);

export async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to Database");
  } catch (error) {
    console.log("Error connecting database: ", error);
  }
}
