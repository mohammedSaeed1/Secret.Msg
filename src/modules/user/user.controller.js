import { Router } from "express";
import { createUrl , getUserProfileByProfileName , deleteUser , getAllUsers} from "./user.service.js";
import { auth } from "../../common/middleware/auth.js";
import allowedTo from "../../common/middleware/allowedTo.js";
import role from "../../utlits/roles.js"
const router = Router();

router.post("/url", auth ,createUrl);
router.get("/:profileName" , getUserProfileByProfileName);
router.get("/" , auth , allowedTo(role.MANGER , role.ADMIN) , getAllUsers);
router.delete("/:userId", auth , allowedTo(role.MANGER , role.ADMIN) ,deleteUser);

export default router;