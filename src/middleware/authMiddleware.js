import jwt from 'jsonwebtoken';

export const protect = async(req,res,next)=>{
try{
    const token = req.headers.authorization;
    if(!token){
        return res.status(401).json({
            message : 'no token provided '
        });
    }
    const jwtToken = token.split("")[1];
    const decoded = jwt.verify(
        jwtToken,
        process.env.JWT_SECRET

    );
    req.user = decoded;
    next();


}catch(err){
    res.status(401).json({
        message:'invalid token'
    });


}
};
