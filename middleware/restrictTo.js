const { CustomError } = require("./errorHandler");

const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new CustomError("Access denied", 403);
    }
    next();
  };
};

module.exports = restrictTo;
