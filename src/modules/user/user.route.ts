import { Request, Response, Router } from "express";
import { userController } from "./user.controller";


const router = Router()

router.post("/register", userController.registerUser)

router.get("/me",(req: Request, res: Response)=>{
 console.log("This is the response of request",res);
 console.log("this is the rquest that Client send", req);
}, userController.getMyProfile)

export const userRoutes = router;