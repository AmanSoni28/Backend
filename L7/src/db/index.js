import mongoose from "mongoose";
import { DB_NAME } from "../constants.js"; 


const connectDB = async ()=>{
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)        
        // console.log(connectionInstance);
        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error("MongoDB connection failed:",error);
        process.exit(1);                               
    }
}

export default connectDB;
















// <------------notes----------->
//line6 : mongoose return a object, here return a response after connected with DB

//What is Process in Nodejs?
// In Node.js, process is a global object that represents the currently running Node.js program.
// You don’t need to import it — it’s always available.

// 🔹 Key Points about process
// It’s an instance of Node’s EventEmitter class.
// It lets you interact with and control the running Node.js application.
// Useful for environment variables, signals, exit codes, and process info.

// 🔹 Common Uses of process
// 1. Environment Variables
// console.log(process.env.PORT);   // read PORT from .env or system

// Used with dotenv to securely store secrets like DB URIs, API keys.

// 2. Exit the Process
// process.exit(0); // exit successfully
// process.exit(1); // exit with failure

// 0 = success, any other number = error.

// 3. Get Info about the Process
// console.log(process.pid);   // Process ID
// console.log(process.cwd()); // Current working directory
// console.log(process.version); // Node.js version

// 4. Event Handling
// process.on("exit", (code) => {
//   console.log(`Process exited with code: ${code}`);
// });

// process.on("uncaughtException", (err) => {
//   console.error("Unhandled error:", err);
// });

// 🔹 Example in real project
// When connecting to MongoDB:
// try {
//   await mongoose.connect(process.env.MONGO_URI);
//   console.log("DB connected");
// } catch (err) {
//   console.error("DB connection failed", err);
//   process.exit(1); // stop app if DB not connected
// }