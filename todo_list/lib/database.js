import mongoose from "mongoose";
//console.log(await dns.getServers());
// le serveur DNS auquel Node.js se connecte[ '127.0.0.1' ]
import dns from "node:dns/promises";
dns.setServers(["1.1.1.1"]);

const mongoURI = process.env.MONGODB_URI;
// console.log("MongoDB URI:", mongoURI); 
 
const connectDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1); // Exit process with failure
  }
};  

export default connectDB;