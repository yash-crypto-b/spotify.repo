import userModels from '../Models/userSchema.js';
import jwt from 'jsonwebtoken';

async function registerUser(req, res) {
    const { username, email, password } = req.body;

    const user = await userModels.create({
        username,
        password,
        email
    });

    const token = jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '7d'
        }
    );

    res.status(201).json({
        message: 'user registered successfully',
        user,
        token
    });
}

export default {
    registerUser
};