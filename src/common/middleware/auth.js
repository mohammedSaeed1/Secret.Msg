import jwt from 'jsonwebtoken';

export const auth = (req, res, next) => {
    
    const authorization = req.headers.authorization;
    const token = authorization.split(" ")[1];
    
      
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    if (decodedToken) {
        // req.userToken = decodedToken;
        next();
    }
    else{
        res.status(401).json({message : "You are not authoriozed to do this action"});
    }
}