import mongoose from "mongoose";

const connection = async () => {
    try {
        await mongoose.connect(process.env.CONNECTION);
        console.log('connected successfully to DB')
    }
    catch (error) {
        console.log(error)
    }
}

export default connection;