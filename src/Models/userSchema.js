import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },
    role:{
        type : String,
        enum: ['user','artist'],
        default: 'user'

    },
    username:{
        type:String,
        default: ""
    },
    bio:{
        type : String,
        default :""
    },
    avatar : {
        type : String,
        default:" "
    },
    followers : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'User'
        }
    ],
    following : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref :' User'
        }
    ]
});

const userModel = mongoose.model('user', userSchema);

export default userModel;