import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(                       //'Schema' is a method use to create Schema, Schema have two objects, first for what you want to store, second for timestamps: store the time when schema(model) is created or updated 
    {            
       username:{
          type: String,
          required: true,
          unique: true,
          lowercase: true
       },
       email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true
       },
       password:{
        type: String,
        required: [true,"password is required"]                //when passsword not fill then show "password is required"
       }          
    },
    {timestamps : true}                                        //store the time when schema(model) is created or updated 
)    

export const User = mongoose.model("User",userSchema)          //here mongoose create a model, name is 'User' and based on 'userSchema'












// <-----------------------notes------------------------>
// very imp: when we connect the model with database(mongoDB), then database Automatically create structure(Schema) of User and name of model store in database in 'Lowercase' and the form of 'plural', Example: 'User' save as 'users'

// 🔹 What is Mongoose?
// Mongoose is an Object Data Modeling (ODM) library of javaScript for MongoDB and Node.js.
// It acts like a bridge between your Node.js code and the MongoDB database.
// It lets you write JavaScript objects and automatically store them as documents in MongoDB.

// 🔹 Why do we need it?
// MongoDB is schema-less → it allows storing anything in documents.
// But in real-world apps, we usually want rules (e.g., "a User must have name, email, password").

// 👉 Mongoose helps by giving:
// Schemas → structure/blueprint for data.
// Models → to create/read/update/delete documents.
// Validation → ensures data is correct before saving.

// Link: https://mongoosejs.com/