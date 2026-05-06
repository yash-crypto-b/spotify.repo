import express from 'express';
import authControllers from '../controllers/authController.js';
import { artistonly } from '../middleware/roleMiddleware.js';
import { protect } from '../middleware/authMiddleware.js';


const router = express.Router();
router.post(
    "upload-song",
    protect,
    artistonly,
    (req,res)=>{
        res.json({
            message:"Song uploaded successfully"
        });
        
    }
)

router.post('/register', authControllers.registerUser);

router.get('/test', (req, res) => {
    console.log('cookies', req.cookies);

    res.json({
        message: 'test route',
        cookie: req.cookies
    });
});

export default router;