import { asyncHandler } from "../utils/asyncHandler.js";
import {ApiError} from '../utils/ApiError.js'
import {User} from '../models/user.model.js'
import {uploadOnCloudinary} from '../utils/cloudinary.js'
import { ApiResponse } from "../utils/ApiResponse.js";
import jwt from 'jsonwebtoken'
import mongoose from "mongoose";
   

const generateAccessAndRefreshTokens = async (userId)=>{
   try {
    const user = await User.findById(userId)
    const accessToken = user.generateAccessToken()
    // console.log(accessToken);
    const refreshToken = user.generateRefreshToken()

    user.refreshToken = refreshToken                                               //add refreshToken in user object   
    await user.save({ validateBeforeSave: false})                                  //refreshToken save in DB
    // console.log(user);
    
    return {accessToken, refreshToken}

   } catch (error) {

    throw new ApiError(500,"Something went wrong while generating access and refereah tiken")
   }
  
}

const registerUser = asyncHandler(async (req, res)=>{
//get user details from frotend
//validation - not empty
//check if user already exist : using username, email
//check for images, check for avatar
//upload them to cloudinary, and check
//create user object,create entry in db
//remove password and refresh token field from response
//check for user creation
//return response  


//get user details from frotend
   const {username, fullName, email, password} = req.body                           //data from 'json' and 'form' come in body              
  //  console.log(req.body);


//validation - not empty
   if([username,fullName,email,password].some((field) => field?.trim() === "")){                          //some() return true/false
      throw new ApiError(500, "All fields are required")
   }
   
//check if user already exist : using username, email
   const existedUser = await User.findOne({                                //User.findOne:find the first matching user and return the all detail
      $or: [{ username }, {email}]                                         //mongoDB operator
   }) 
  //  console.log(existedUser);


   if(existedUser){
    throw new ApiError(409,"User with email or username already exists")
   }

//check for images, check for avatar

   console.log(req.files);                                             //because we add multer middleware so multer give access of req.files

   let avatarLocalPath;
   let coverImageLocalPath;

   if(req.files && Array.isArray(req.files.avatar) && req.files.avatar.length>0){
    avatarLocalPath = req.files.avatar[0].path                                          //take the path of avatarLocalPath
   }

   if(req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length>0){
    coverImageLocalPath = req.files.coverImage[0].path
   }

   if(!avatarLocalPath){
      throw new ApiError(400, " avatar file is required");
   } 

//upload them to cloudinary, and check avatar
   const avatar = await uploadOnCloudinary(avatarLocalPath)                                     //upload on cloudinary
  //  console.log(avatar);
   
   const coverImage = await uploadOnCloudinary(coverImageLocalPath)      //if coverImageLocalPath not give then cloudinary return empty string  

   if(!avatar){
    throw new ApiError(400, " avatar file does not upload on cloudinary ");
   }

//create user object, create entry in db  
  const user = await User.create({                                               //create a object and enter in DB                
    fullName,
    avatar : avatar.url, 
    coverImage : coverImage?.url || "",                                          //if coverImage not upload then empty string
    email,                                                                       //email : email 
    password,
    username : username.toLowerCase()
  })
  // console.log(user);
  

//remove password and refresh token field from response 
  const createdUser = await User.findById(user._id).select(//mongodb automatic generate '_id', User.findById(user._id) find all the data of user
    "-password -refreshToken"                                                //select(): By default select all, so we write do not select
  )
  // console.log(createdUser);
  

//check for user creation 
  if(!createdUser){
    throw new ApiError(500, "Sonthing went wrong while registering the user")
  }

//return response  
  return res.status(201).json(
    new ApiResponse(200, createdUser,"User register Successfully")
  )
                               
})                                       


const loginUser = asyncHandler(async (req, res) => {
  //data take from req.body
  //login base on email or username
  //find the user
  //password check
  //generate access and referesh token
  //send access and referesh token in cookie

//data take from req.body
  const {username, email, password} = req.body  

//login base on email or username  
  if(!( username || email )){
    throw new ApiError(400, "username or email is reruired")
  }

//find the user 
  const user = await User.findOne({
    $or: [{username}, {email}]
  })
      
  if(!user){
    throw new ApiError(404, "user does not exist")
  }

//password check
 const isPsswordValid=await user.isPasswordCorrect(password)          

 if(!isPsswordValid){
   throw new ApiError(401, "Invalid user credentials")
 }

//generate access and referesh token
const {accessToken, refreshToken} = await generateAccessAndRefreshTokens(user._id)


const loggedInUser = await User.findById(user._id).select("-password -refreshToken")                   //remove password and refreshToken

//send access and referesh token in cookie
const options = {
  httpOnly: true,                  //By Default cookie is modify everywhere(frontend also) but 'httpOnly: true' so only server modify the cookie
  secure: true                     //Safe from insecure transmission
}

  return res
  .status(200)
  .cookie("accessToken", accessToken, options)               //key, value, options 
  .cookie("refreshToken", refreshToken, options)             //we have req.cookie because we use cookieParser() middleware in app.js
  .json(
    new ApiResponse(200, {user : loggedInUser, accessToken, refreshToken}, "User loggesIn Successfully" )
  )

} )

const logoutUser = asyncHandler(async (req,res)=>{
//remove refreshToken from DB
//clear cookies
   
  await User.findByIdAndUpdate(
    req.user._id,                                                    //we have req.uses because use auth middleware 
  {
    $unset:{                                                          //mongoDB operator
      refreshtoken: 1                                                 //remove the 'refreshtoken' field from document(DB), //1 means remove the field from DB
    }
  },
  {
    new: true                                                         //new:true :  use to get updated value
  }
 )
 console.log(await User.findById(req.user._id));
 

 const options = {
  httpOnly: true,                  
  secure: true
}

 return res
 .status(200)
 .clearCookie("accessToken", options)                                        //for clear cookie: pass cookie name and options
 .clearCookie("refreshToken", options)
 .json( 
  new ApiResponse(200, {}, "User logged out successfully") 
 )


})

const refreshAccessToken = asyncHandler(async (req, res)=>{

  const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken

  if(!incomingRefreshToken){
    throw new ApiError(401,"unauthorized request")
  }

  const decodedToken = jwt.verify(incomingRefreshToken,process.env.REFRESH_TOKEN_SECRET)

  const user = await User.findById(decodedToken?._id)

  if(!user){
    throw new ApiError(401, "Invalid refresh Token")
  }

  if(incomingRefreshToken !== user?.refreshToken){                              //check incomngRefreshToken and DB store refreshToken same or not
    throw new ApiError(401, "Refresh token is expired or used")
  }

  const {accessToken, refreshToken} = await generateAccessAndRefreshTokens(user._id)

  const options = {
    httpOnly: true,
    secure:true
  }
  
  return res
  .status(200)
  .cookie("accessToken", accessToken, options)
  .cookie("refreshToken", refreshToken, options)
  .json(
      new ApiResponse(200,{accessToken, refreshToken}, "Access Token refresh")
   )

})

const changeCurrentPassword = asyncHandler(async (req, res)=>{
   const {oldPassword, newPassword} = req.body 

   const user = await User.findById(req.user?._id)
  //  console.log(user);
   
   const isPasswordCorrect = await user.isPasswordCorrect(oldPassword)

   if(!isPasswordCorrect){
    throw new ApiError(400, "Invalid old Password")
   }

   user.password= newPassword
   await user.save({validateBeforeSave:false})                                                   //save in DB

   return res.status(200).json(
    new ApiResponse(200, {}, "Passwoed  changed Successlly")
   )
})

const getCurrentUser = asyncHandler(async (req,res)=>{
    return res.status(200).json(
      new ApiResponse(200, req.user, "Current user fetched successfully")
    )
})

const updateAccountDetails = asyncHandler(async (req, res)=>{
      
  const {fullName, email} = req.body

  if(!fullName || !email){
    throw new ApiError(400, "All fiels are required")
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      $set:{                                                                          //'set' is MongoDB update queries
        fullName,                                                                     //same as fullName: fullName
        email: email
      }
    },
    {new: true}
  ).select("-password")

  return res.status(200).json(
    new ApiResponse(200, user, "Account details update successfully")
  )

})

const updateUserAvatar = asyncHandler(async (req, res)=>{
    const avatarLocalPath = req.file?.path
    // console.log(req.file);
                      
    if(!avatarLocalPath){
      throw new ApiError(400, "Avatar file is missing")
    }

    const avatar = await uploadOnCloudinary(avatarLocalPath)

    if(!avatar.url){
      throw new ApiError(400, "Error while uploading avatar on cloudinary")
    }

    const uesr = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set:{
          avatar: avatar.url
        }
      },
      {new: true}
    ).select("-password")

    return res.status(200).json(
      new ApiResponse(200, uesr, "Avatar updated successfully")
    )
})

const updateUserCoverImage = asyncHandler(async (req, res)=>{
    const coverImageLocalPath = req.file?.path

    if(!coverImageLocalPath){
      throw new ApiError(400, "Cover image file is missing")
    }

    const coverImage = await uploadOnCloudinary(coverImageLocalPath)

    if(!coverImage.url){
      throw new ApiError(400, "Error while uploading cover image on cloudinary")
    }

    const uesr = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set:{
          coverImage: coverImage.url
        }
      },
      {new: true}
    ).select("-password")

    return res.status(200).json(
      new ApiResponse(200, uesr, "Cover image updated successfully")
    )
})

const getUserChannelProfile = asyncHandler(async (req, res)=>{
    const{username} = req.params

    if(!username?.trim()){
        throw new ApiError(400, "username is missing")
    }                         

   const channel = await User.aggregate([                                    //aggregate return array
      {
        $match:{
          username: username?.toLowerCase(),                             //match 'username' on bases of 'username', and return all the details
        }
      },
      {                                                                      //find subsribers
        $lookup:{                              
          from: "subscriptions",                                             //Subscription = subscriptions(in DB)
          localField: "_id",
          foreignField: "channel",
          as: "subscribers"
        }
      },
      {                                                                      //find subsribe by me
        $lookup:{                              
          from: "subscriptions",                                             
          localField: "_id",
          foreignField: "subscriber",
          as: "subscribedTo"
        }
      },
      {
        $addFields: {                                                   //add new fields
          subscribersCount: {                                           //add field 'subscribersCount' in user Schema
            $size: "$subscribers"                                       //count subscriber
          },
          channelsSubscribedToCount: {                                  //add field 'channelsSubscribedToCount' in user Schema
            $size: "$subscribedTo"                                      //count subscribed by me
          },
          isSubscribed: {                                                             //find i subscribe the channel or not
             $cond: {                                                                 //condition operatoer
              if: {$in: [req.user._id, "$subscribers.subscriber"]},                   //find 'id' in 'subscriber' 
              then: true,                                                             //if find return true
              else: false                                                             //if not find return false
             }
          }
        }
      },
      {
        $project: {                                                   //select specific fields to return
            fullName: 1,
            username: 1,
            subscribersCount: 1,
            channelsSubscribedToCount: 1,
            isSubscribed: 1,
            email: 1,
            avatar: 1,
            coverImage: 1
        }
      }
   ])
  //  console.log(channel);
  if(!channel?.length){
     throw new ApiError(404, "channel does not exist")
  }

  return res.status(200).json(
    new ApiResponse(200,channel[0], "User channel fetched successfully")
  )
   
})

const getWatchHistory = asyncHandler(async (req, res)=>{

  const user = await User.aggregate([
    {
      $match: {
        _id: new mongoose.Types.ObjectId(req.user._id)
      }
    },
    {
      $lookup: {                                                   
        from: "videos",
        localField: "watchHistory",
       foreignField: "_id",
       as: "watchHistory",
       pipeline:[                                                                                //for fill 'owner' field of 'Video' 
        {
            $lookup: {                 
              from: "users",
              localField: "owner",
              foreignField: "_id",
              as: "owner",
              pipeline: [                                
                {
                  $project:{                                                                    //'owner' field return
                    fullName: 1,
                    username: 1,
                    avatar: 1                             
                  }
                }
              ]
            }                     
        },
        {                                                               
        $addFields: {
         owner: {
          first: "owner"                                                               //pic only first data, return object
         }
        } 
        }
       ]
      }           
    }
  ])

  return res.status(200).json(
    new ApiResponse(200, user[0].watchHistory, "watch history successfully")
  )
})

export {
  registerUser, 
  loginUser, 
  logoutUser, 
  refreshAccessToken, 
  changeCurrentPassword, 
  getCurrentUser, 
  updateAccountDetails, 
  updateUserAvatar, 
  updateUserCoverImage,
  getUserChannelProfile,
  getWatchHistory
}





                              



// <----------------------notes--------------------->
// 🔹 What is some()?
// some() is an array method in JavaScript.
// It checks if at least one element in the array passes a test (the condition you give).
// It returns:
// true → if at least one element matches the condition.
// false → if no element matches.

// 🔹 Example 1: Check if array has any even number
// const numbers = [1, 3, 5, 8];
// const hasEven = numbers.some(num => num % 2 === 0);
// console.log(hasEven);  // true (because 8 is even)

// 🔹 Example 2: Check if names include "Aman"
// const names = ["Rahul", "Soni", "Aman"];
// const found = names.some(name => name === "Aman");
// console.log(found);  // true

// <-------------------------------------------------->
// 'User' create from mongoose, so when we want, User call(communicate) the DB 

// <------------------------------------------------->
// What is $set in MongoDB?
// The $set operator is used to update a field’s value in a MongoDB document.
// If the field already exists, $set updates it.
// If the field does not exist, $set creates it.

// 💡 Syntax
// db.collection.updateOne(
//   { <filter> },
//   { $set: { <field1>: <value1>, <field2>: <value2> } }
// )

// 🧩 Example
// Suppose you have a collection users:

// {
//   "_id": 1,
//   "name": "Aman",
//   "email": "aman@gmail.com",
//   "age": 21
// }

// Now, you want to update Aman’s age to 22.

// db.users.updateOne(
//   { name: "Aman" },
//   { $set: { age: 22 } }
// )

// ✅ Result:

// {
//   "_id": 1,
//   "name": "Aman",
//   "email": "aman@gmail.com",
//   "age": 22
// }

// 📘 If the field doesn’t exist

// Let’s say you want to add a new field status.

// db.users.updateOne(
//   { name: "Aman" },
//   { $set: { status: "active" } }
// )


// ✅ Result:

// {
//   "_id": 1,
//   "name": "Aman",
//   "email": "aman@gmail.com",
//   "age": 22,
//   "status": "active"
// }

// <----------------------------------------------------------------------------------------------->
// 📌 What is Aggregation Pipeline?                     //link: https://www.mongodb.com/docs/manual/core/aggregation-pipeline/ 
// Think of it like a conveyor belt in a factory.
// You put raw materials (your MongoDB data) on the belt.
// As it moves forward, each station (called a stage) does some processing.
// At the end, you get the final product (processed data).

// 📌 How does it work?
// Data from your collection enters the pipeline.
// Each stage transforms the data in some way (filter, group, sort, calculate, reshape, etc.).
// The output of one stage becomes the input of the next stage.
// Finally, you get the result you want.

// 📌 Common Stages
// $match → Filters documents (like WHERE in SQL).
// $group → Groups data and can do calculations (like GROUP BY in SQL).
// $sort → Sorts documents (ascending/descending).
// $project → Selects specific fields or creates new ones.
// $limit / $skip → Controls how many results you get.

// ✅ In short:
// Aggregation pipeline = step-by-step processing of data to get meaningful results (like reports, statistics, summaries).

// <------------------------------->
// 📌 What is $lookup?
// $lookup is like a JOIN in SQL. ($lookup = left join)
// It lets you combine documents from two collections based on a matching field.
// Useful when your data is split across collections (like orders and customers).

// 📌 Example
// 🎯 Collections

// orders collection:

// { "_id": 1, "item": "Book", "customer_id": 101 }
// { "_id": 2, "item": "Pen", "customer_id": 102 }
// { "_id": 3, "item": "Laptop", "customer_id": 101 }


// customers collection:

// { "_id": 101, "name": "Aman" }
// { "_id": 102, "name": "Riya" }

// 🎯 Query with $lookup
// db.orders.aggregate([
//   {
//     $lookup: {
//       from: "customers",        // collection to join
//       localField: "customer_id",// field in orders
//       foreignField: "_id",      // field in customers
//       as: "customerDetails"     // output field
//     }
//   }
// ])

// 🎯 Result
// [
//   {
//     "_id": 1,
//     "item": "Book",
//     "customer_id": 101,
//     "customerDetails": [ { "_id": 101, "name": "Aman" } ]
//   },
//   {
//     "_id": 2,
//     "item": "Pen",
//     "customer_id": 102,
//     "customerDetails": [ { "_id": 102, "name": "Riya" } ]
//   },
//   {
//     "_id": 3,
//     "item": "Laptop",
//     "customer_id": 101,
//     "customerDetails": [ { "_id": 101, "name": "Aman" } ]
//   }
// ]

// <------------------------------->
// 📌 What is $project?
// $project is used in the aggregation pipeline to select specific fields you want in the output.
// You can also add new fields or remove fields.
// Think of it like SELECT columns in SQL.

// 📌 Syntax
// {
//   $project: {
//     field1: 1,    // include this field
//     field2: 0,    // exclude this field
//     newField: "some value",  // create a new field
//     calculatedField: { $add: ["$fieldX", "$fieldY"] } // computed field
//   }
// }

// 1 → means include the field.
// 0 → means exclude the field.
// You can also assign expressions (to calculate or transform data).

// 📌 Example 1: Select Specific Fields
// Suppose you have a collection users:
// { "name": "Aman", "age": 21, "city": "Delhi" }
// { "name": "Riya", "age": 22, "city": "Mumbai" }

// Query:
// db.users.aggregate([
//   { $project: { name: 1, city: 1 } }
// ])

// Result:
// { "_id": ObjectId("..."), "name": "Aman", "city": "Delhi" }
// { "_id": ObjectId("..."), "name": "Riya", "city": "Mumbai" }

// 👉 Only name and city are included.

// <------------------------------->
// 📌 What is $addFields?
// $addFields is used in aggregation pipeline.
// It adds new fields to each document.
// You can also update an existing field by overwriting it.

// 👉 Think of it like saying:
// “Take each document, and attach one more field to it.”

// 📌 Syntax
// {
//   $addFields: {
//     newField: <expression>,
//     anotherField: <expression>
//   }
// }

// 📌 Example 1: Add a Simple Field
// Suppose we have a users collection:

// { "name": "Aman", "age": 21 }
// { "name": "Riya", "age": 22 }

// Query:
// db.users.aggregate([
//   { $addFields: { country: "India" } }
// ])

// Result:
// { "name": "Aman", "age": 21, "country": "India" }
// { "name": "Riya", "age": 22, "country": "India" }

// 👉 Added country field to all documents.

// <------------------------------->
// 📌 What is $match?
// $match is used in the aggregation pipeline.
// It filters documents based on given conditions.
// It works just like find() but inside a pipeline.

// 👉 Think of it as:
// “Only pass the documents that match this condition to the next stage.”

// 📌 Syntax
// {
//   $match: {
//     field: value
//   }

// You can use operators like $gt, $lt, $in, $and, $or, etc.

// 📌 Example 1: Simple Filter
// Collection: users
// { "name": "Aman", "age": 21 }
// { "name": "Riya", "age": 25 }
// { "name": "Sohan", "age": 30 }

// Query:
// db.users.aggregate([
//   { $match: { age: 25 } }
// ])

// Result:
// { "name": "Riya", "age": 25 }

// <----------------------------------------------------------------->
// _id is a string not origin db id but when use User.findById(_id) then mongoose conver it original db _id and find 
// line:432, but mongoose give mongoose.Types.ObjectId() to convert original db id, because aggregation work on original db id