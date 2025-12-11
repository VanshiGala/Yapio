import {Router} from "express";
import { logout, login, signup,updateProfile, checkAuth } from "../controllers/authController";
import { protectRoute } from "../middleware/auth";

const AuthRouter = Router()

AuthRouter.post("/signup",signup)

AuthRouter.post("/login",login)

AuthRouter.post("/logout",logout)

AuthRouter.put('/update-profile',protectRoute,updateProfile)

AuthRouter.get('/check', protectRoute,checkAuth)
export default AuthRouter;