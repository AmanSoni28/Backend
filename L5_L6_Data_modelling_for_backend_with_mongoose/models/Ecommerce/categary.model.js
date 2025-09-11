import mongoose from 'mongoose'

const categorySchema = new mongoose.Schema({
    name:{
        tupe: String,
        required:true
    }
},{timestamp:true})

const Category = mongoose.model("Categary", categorySchema)                