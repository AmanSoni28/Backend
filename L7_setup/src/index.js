// require('dotenv').config({path:'./.env'})                  //Common.js                    
                                       
import dotenv from 'dotenv'                                   //module.js
import connectDB from "./db/index.js";    
import {app} from './app.js'

dotenv.config({path: './.env'});                


connectDB()
.then(()=>{
     app.on("error",(error)=>{                           //when express app not connect with DB
            console.log("express app is not connect with database :",error);
            throw error;
        })

    app.listen(process.env.PORT || 8000, ()=>{
        console.log(`Server is running at port : ${process.env.PORT}`);
    })
})
.catch((err)=>{
    console.error("Mongodb connection Failed ! ", err);
})




/*
import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import express from "express"
import dotenv from 'dotenv'
dotenv.config({path:'./.env'});  
const app = express();
;(async ()=>{
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log("database connected successfully");
        app.on("error",(error)=>{                           //when express app not connect with DB
            console.log("express app is not connect with database :",error);
            throw error;
        })

        app.listen(process.env.PORT,()=>{
            console.log(`App is listening on port ${process.env.PORT}`);
        })

    } catch (error) {
        console.error("MongoDB connection failed:",error);
        throw error;
    }
})()     */




// <---------------notes---------------->
// two way of connect DB, first is connect database in index file (like above commented code)
// second is connect database in seprate file(db) and use in index file 

// <----two way of using dotenv----->
// import dotenv from 'dotenv' 
// dotenv.config({path:'./.env'});   
// or 
// in package.json in script : "dev":"node -r dotenv/config src/index.js"

// What is app.on()?
// In Express, app is basically an EventEmitter (inherited from Node.js’s core events module).
// .on(event, callback) means: listen for a specific event and run the callback when that event happens.
// So here:
// app.on("error", (error) => { ... })

// You are telling the Express app:
// 👉 “Whenever an error event happens, run this function with the error object.”

// <----------------------------------------------------->
// we write 
// "dev": "nodemon -r dotenv/config --experimental-json-modules src/index.js" in package.json inside od script
// or 
//import dotenv from 'dotenv' and dotenv.config({path: './.env'});  in index.js file
