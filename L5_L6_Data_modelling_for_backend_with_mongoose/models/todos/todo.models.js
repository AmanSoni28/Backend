import mongoose from "mongoose";

const todoSchema=new mongoose.Schema({
    content:{       
       type: String,                                   //youtube or job or gym
       required: true                   
    },
    complete:{
        type: Boolean,
        default: false
    },
    createdBy:{
     type: mongoose.Schema.Types.ObjectId,              //make relation between one Schema(model) to another Schema(model), here make relation b/w Todo and User
     ref: "User"                                        //pass Reference
    },
    subTodos:[                                          //array of sub-Todos : [youtube,job,gym]
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SubTodo"                              
        }  
    ]               
 },{timesteps:true})

export const Todo = mongoose.model("Todo",todoSchema);