import mongoose from "mongoose"

const orderItemSchema = new mongoose.Schema({
    productId:{
       type: mongoose.Schema.Types.ObjectId,
       ref: "Product"
    },
    quantity:{
        type: Number,
        required : true
    }
})

const orderSchema = new mongoose.Schema({
    orderPrice:{
        type: Number,
        require: true
    },
    costomer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    orderItem:{
        type:[orderItemSchema]                             //array of orderItemSchema
    },
    address:{
        type: String,
        required: true
    },
    status:{
        type:String,
        enum:["PENDING","CANCELLED","DELIVERED"],          //status only : "PENDING" or "CANCELLED" or "DELIVERED"
        default:"PENDING"
    }
},{timestamps:true})

export const Order = mongoose.model("Order",orderSchema)