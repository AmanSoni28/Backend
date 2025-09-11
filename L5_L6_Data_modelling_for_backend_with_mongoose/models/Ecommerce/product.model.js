import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
    discription: {
        type: String,
        required : true
    },
    name: {
        type: String,
        required : true
    },
    productImage : {
        type: String                         //image upload on Cloudinary and URL of image given by Cloudinary store here
    },
    price:{
        type: Number,
        default : 0
    },
    stock : {
        type: Number,
        default: 0
    },
    categary:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Categary",
        require: true
    },
    owner:{
      type: mongoose.Schema.Types.ObjectId,
      ref: "user"
    }
},{timestamp: true})

export const Product = mongoose.model("Product",productSchema)


//mongoDB in strong DB, if we want, then store the image in DB in the form of buffer, but image take much space, so
//1.we store the image on our server and public URL of image from server store in DB 
//2.use thirt part services (Ex-AWS,Cloudinary), we upload the image on the plateform, then public URL of image given by plateform store in DB