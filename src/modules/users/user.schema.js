import { timeStamp } from "console";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    profilePic: {
        type: [String]
    },

}, { timeStamp: true },);

export const userModel = mongoose.model('User' , userSchema);