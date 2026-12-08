import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    receiverId :{
        type : mongoose.Types.ObjectId,
        required: true
    },
    content:{
        type : String,
        required: true,
    },
    title:{
        type : String,
        required: true
    }
},{
    timestamps: true
})


export const Message = mongoose.model("Message",messageSchema);