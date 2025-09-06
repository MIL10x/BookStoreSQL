const jwt = require("jsonwebtoken");
 
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
 
  if (!authHeader) return res.status(401).json({ message: "No token provided" });
  
  try {
    const decoded = jwt.verify(authHeader, process.env.DB_SECRET_KEY);
    req.user = decoded; 
    next();
  } catch (err) {
    res.status(401).send("Invalid token");
  }
};
 
module.exports = authMiddleware;
 