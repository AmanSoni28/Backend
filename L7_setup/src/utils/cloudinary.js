import { v2 as cloudinary } from 'cloudinary';
import fs from "fs"
import dotenv from 'dotenv'  
dotenv.config({path: './.env'}); 

// Configuration
cloudinary.config({ 
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
    api_key: process.env.CLOUDINARY_API_KEY, 
    api_secret: process.env.CLOUDINARY_API_SECRET
 });


 //using multer user uploaded file save in local server and here take the localFilePath from local server and upload on clodinary
 const uploadOnCloudinary = async (localFilePath)=>{
    console.log(localFilePath);
    
    try {
        if(!localFilePath)  return null;
        
        //upload the file on cloudinary
        const response = await cloudinary.uploader.upload(localFilePath,{ 
            resource_type: "auto"                                                   //automatic detect file type(image,vedio,pdf)
         })                                                 

        //file has been upload successfull
        console.log("file is upload on cloudinary", response.url)                   //url from cloudinary
        fs.unlinkSync(localFilePath);                                       //remove the save file from local server(from public/temp folder)
        return response;

    } catch (error) {
        fs.unlinkSync(localFilePath);                           //remove the save file from local server(from public/temp folder)
        console.log(error);
        
        return null;
    }
 }

 export {uploadOnCloudinary}

  





//  <--------------------------notes----------------------------->
//  🔹 What is Cloudinary(https://console.cloudinary.com/)?
// Cloudinary is a cloud service where you can store, manage, and deliver images and videos.
// Instead of keeping images/videos inside your server, you upload them to Cloudinary.
// Then you get a special URL to use those images/videos anywhere (like in your app or website).
// for documentation: https://console.cloudinary.com/app/c-684d5a8fbe2b5987c1a545a4667a33/image/getting-started

// <-------------------------------------------------------->
// 🔹 What is fs in Node.js?       (link : https://nodejs.org/api/fs.html)
// fs stands for File System.
// It is a built-in module in Node.js (no need to install).
// It lets you work with files and folders on your computer/server.

// 🔹 What can fs do?
// Using fs, you can:
// Read files (open and see what’s inside).
// Write files (create new or update existing files).
// Delete files.
// Rename files.
// Create or remove folders (directories).