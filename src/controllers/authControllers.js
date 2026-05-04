import  userModels from '../Models/userSchema';
import jwt from 'jsonwebtoken';
async function registerUser(req,res){
    const{username,email,password} = req.body;
    const user = await userModels.create({
        username,password,email
    })
}
const token = jwt.sign({
    id: user._id

},process.env.JWT_SECRET)
res.status(201).json({
    message: 'user registered successfully',
    user,
    token
})
export default {
    registerUser};
    