import express from 'express';
import authControllers from '../controllers/authController.js';

const router = express.Router();
router.post('/register',authControllers.registerUser);
router.get('/singup',signup);

router.get('/test',(req,res)=>{
    console.log('cookies',req.cookies);
    res.json({
        message : 'test route',
        cookie : req.cookies
    });

})
export default router;
