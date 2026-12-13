import { Router } from "express";
import { getAllMessages , sendMessage , getMessageById , deleteMessage} from "./message.service.js";
import { auth } from "../../common/middleware/auth.js";
const router = Router();

router.post('/',sendMessage);
router.get('/:messageId' , auth,getMessageById);
router.get('/:userId' , auth ,getAllMessages);
router.delete('/:messageId', auth ,deleteMessage);


export default router;