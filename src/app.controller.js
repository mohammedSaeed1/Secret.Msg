import dotenv from "dotenv";
import express from 'express';
import { databaseConnection } from './database/connection.js';
import userRouter from './modules/user/user.controller.js';
import authRouter from './modules/auth/auth.controller.js';
import messageRouter from './modules/message/message.controller.js';
export const bootstrap = async () =>{
   
    dotenv.config();
    await databaseConnection();
        
    const app = express();
     app.use(express.json());
     app.use('/api/user',userRouter);
     app.use('/api',authRouter);
     app.use('/api/message',messageRouter);

    app.listen(process.env.PORT, () =>{
         console.log(`Server is running on port ${process.env.PORT} `);
    })
}