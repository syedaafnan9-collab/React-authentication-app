const jwt = require("jsonwebtoken");

const VerifyToken = (req, res, next) => {
  try {
    const authheaders = req.headers.authorization;

    if (!authheaders || !authheaders.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Access Denied" });
    }

    const token = authheaders.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = VerifyToken;