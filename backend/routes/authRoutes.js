import { Router } from "express";
import { registerUser,loginUser,getUsers } from "../controllers/authControllers.js";
import { protect } from "../middleware/authMiddlewares.js";
import { admin } from "../middleware/adminMiddleware.js";

export const userRouter = Router();

userRouter.post('/register',registerUser);
userRouter.post('/login',loginUser);
userRouter.get('/users',protect, admin, getUsers);