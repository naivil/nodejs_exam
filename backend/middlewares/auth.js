import jwt from 'jsonwebtoken'
import envConfig from '../configs/envConfig.js';
import userModel from '../models/User.js';
const userAuth=async(req,res,next)=>{
    try {
        const authHeader = req.headers.authorization;
        if(!authHeader){
            return res.status(401).json({
                success:false,
                message:"Authorization header missing. Please login"
            })
        }
        const token = authHeader.split(" ")[1];
        if(!token){
            return res.status(401).json({
                success:false,
                message:"Token not found. Please login"
            })
        }
        const decoded = jwt.verify(token,envConfig.SECRET_KEY);
        const user = await userModel.findById(decoded.id);
        if(!user){
            return res.status(401).json({
                success:false,
                message:"User not found. Please login"
            })
        }
        req.user = user;
        next();
    } catch (error) {
        if(error.name === 'TokenExpiredError'){
            return res.status(401).json({
                success:false,
                message:"Token expired. Please login again"
            })
        }
        return res.status(401).json({
            success:false,
            message:"Invalid token. Please login"
        })
    }
}

export default userAuth;
