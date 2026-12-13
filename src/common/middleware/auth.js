import jwt from 'jsonwebtoken';

export const auth = (req, res, next) => {
    
    const authorization = req.headers.authorization;
    const token = authorization.split(" ")[1];
    
      
    const currentUser = jwt.verify(token, process.env.JWT_SECRET);
    
    if (currentUser) {
        req.currentUser = currentUser;
        next();
    }
    else{
        res.status(400).json({message : "Try again with correct information"});
    }
}