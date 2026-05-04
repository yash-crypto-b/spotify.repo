import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    email : {
        type : String,
        required : String,
        unique : true
    },
    password : {
        type : String,
        required : true ,
        
    }

})
const userModel = mongoose.model('user',userSchema);
export default userModel;
