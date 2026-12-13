import mongoose from "mongoose";
import role from "../../utlits/roles.js"

const userSchema = new mongoose.Schema({
    name:{
        type : String,
        required: true
    },
    email:{
        type : String,
        required: true,
        unique : true
    },
    password:{
        type : String,
        required: true
    },
    profileName:{
         type : String,
        required: true,
        unique : true
    },
    image:{
        type : String
    },
    role:{
        type: String,
        enum: [ role.MANGER , role.ADMIN , role.USER],
        default : role.USER
    }
},{
    timestamps: true
})


export const User = mongoose.model("User",userSchema);