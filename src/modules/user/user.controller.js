import { Router } from "express";
import { createUrl , getUserDataByURL , deleteUser , getAllUsers} from "./user.service.js";
import { auth } from "../../common/middleware/auth.js";
import allowedTo from "../../common/middleware/allowedTo.js";
import role from "../../utlits/roles.js"
const router = Router();

// router.get("/profile", auth ,getProfile);
router.post("/url", auth ,createUrl);
// router.get("/" , auth ,getUserDataByURL);
router.get("/" , auth ,getAllUsers);
router.delete("/:userId", auth , allowedTo(role.MANGER , role.ADMIN) ,deleteUser);

export default router;