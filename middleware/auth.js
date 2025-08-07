const jwt = require("jsonwebtoken");
const { CustomError } = require("./errorHandler");

const authMiddleware = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  if (!token) {
    throw new CustomError("No token provided", 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      throw new CustomError("Token expired", 401);
    }
    throw new CustomError("Invalid token", 401);
  }
};

module.exports = authMiddleware;
