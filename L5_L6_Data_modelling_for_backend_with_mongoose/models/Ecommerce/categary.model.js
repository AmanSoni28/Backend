import mongoose from 'mongoose'

const categorySchema = new mongoose.Schema({
    name:{
        tupe: String,
        required:true
    }
},{timestamp:true})

export const Category = mongoose.model("Category", categorySchema)                