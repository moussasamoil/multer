import express from 'express';
import asyncHandler from '../../utils/asyncHandler.js';
import * as uploadImage from './user.service.js';
import { upload } from '../../utils/multer.js';
export const userRouter = express.Router();

userRouter.post("/uploadImage", upload.single("image") , asyncHandler(uploadImage.uploadImage));

userRouter.get("/retrieveUserData/:id",asyncHandler(uploadImage.retrieveUserData));
userRouter.get('/image/:fileName',asyncHandler(uploadImage.getImage) );