import mongoose from "mongoose";
import { configDotenv } from "dotenv";
configDotenv();

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('connected to th database');

    }catch(err){
        console.log('there is an error  in connecting to the database');
    }


}
export default connectDB;
