import jwt from 'jsonwebtoken';
import User from '../model/UserModel.js';



export const  protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            res.status(401).json({message:"Not Authorised, token failed"});
        }

    }
    if(!token){
        res.status(401).json({message:"Not authorised, no token"});
    }


}