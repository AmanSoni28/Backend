import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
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
    passowrd:{
    type: String,
    required: true,
    }
},{timesptamps:true})

export const User = mongoose.model("User",userSchema)                                 