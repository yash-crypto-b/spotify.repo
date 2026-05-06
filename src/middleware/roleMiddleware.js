export const artistonly = (req,res,next)=>{
    if(req.user.role !== 'artist'){
        return res.status(403).json({
            message : "access denied.Artists only"
        })
    }
    next();
    
}