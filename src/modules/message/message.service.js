import { User } from "../../database/models/user.model.js";
import { Message } from "../../database/models/message.model.js";

export const sendMessage = async (req , res) => {
    const {receiverId ,title , content} = req.body;
     const user = await User.findById(receiverId);
     if(user){
    const message = await Message.create({receiverId , title , content});
    res.status(200).json({message:"success",message});
     }
     else{
    res.status(404).json({message:"The receiver is not found"});
     }
}

export const getAllMessages = async (req , res) => {
     const userId = req.currentUser.userId;
     
      const user = await User.findById(userId);
     if(user){
       const messages = await Message.find({receiverId:user._id});
       if(messages.length < 1) return res.status(404).json({message : "No messages available for this user"});
       res.status(200).json({message:"success",messages});
     }
     else{
      res.status(404).json({message:"User is not found !!"});
     }
}

export const getMessageById = async (req , res) =>{
       
    const {messageId} = req.params;
    
    const message = await Message.findOne({_id:messageId});
    if(message){
        res.status(200).json({message:"success", message});
    }
    else{
        res.status(404).json({message:"Message is not found !!"});
    }
}

export const deleteMessage = async (req , res) =>{
    const {messageId} = req.params;
    const message = await Message.findOne({ _id: messageId});
     if(message && message.receiverId == req.currentUser.userId){
     const message = await Message.findByIdAndDelete(messageId);
     message ?  res.status(200).json({message:"success"}):
     res.status(500).json({message:"something went wrong !!"})
     }
     else{
        res.status(404).json({message:"message not found or you are not the owner of the message"});
     }
} 
