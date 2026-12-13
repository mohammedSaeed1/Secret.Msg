export default (...roles) => {
     return (req, res, next) => {
          if (!roles.includes(req.currentUser.userRole))
               return res.status(401).json({ message: "You are not authorized to do this action !" });
          next();
     }
}