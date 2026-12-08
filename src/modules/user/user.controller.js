import { Router } from "express";
import { createUrl , getUserDataByURL , deleteUser , getAllUsers} from "./user.service.js";
import { auth } from "../../common/middleware/auth.js";
const router = Router();

// router.get("/profile", auth ,getProfile);
router.post("/url", auth ,createUrl);
// router.get("/" , auth ,getUserDataByURL);
router.get("/" , auth ,getAllUsers);
router.delete("/user", auth ,deleteUser);

export default router;