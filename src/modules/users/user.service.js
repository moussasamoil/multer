import { userModel } from "./user.schema.js";
import path from 'path';

export const uploadImage = async (req, res, next) => {
    let {name}= req.body;
    console.log(req.files);
    console.log(req.file);
    const user = await userModel.create({name,profilePic:req.file.filename});
    res.status(200).json({message:'image upload success' ,info:user})
}

export const retrieveUserData = async(req,res,next)=>{
    let id=req.params.id;
    
    let checkExistUser = await userModel.findById(id);

    if(!checkExistUser) return next(new Error('this user not found'));
    res.status(200).json({message:'success get user data' , data:checkExistUser})
}



export const getImage = (req, res,next) => {
    res.sendFile(
        path.join(process.cwd(), 'src', 'pics', req.params.fileName)
    );
};