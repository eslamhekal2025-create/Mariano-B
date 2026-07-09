
import express from "express";

import {deleteAllusers, Login, register} from "./user.controller.js";

const userRouter=express.Router()

userRouter.post("/register",register)

userRouter.post("/login",Login)

userRouter.delete("/deleteAllusers",deleteAllusers)

export default userRouter