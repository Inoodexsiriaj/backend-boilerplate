const { body } = require("express-validator");
const User = require("../models/UserModel");

const updateProfileValidation = [
  body("name")
    .optional()
    .notEmpty()
    .withMessage("Name cannot be empty")
    .trim()
    .escape(),
  body("email")
    .optional()
    .isEmail()
    .withMessage("Invalid email address")
    .normalizeEmail()
    .custom(async (value, { req }) => {
      const user = await User.findOne({ email: value });
      if (user && user._id.toString() !== req.user.id) {
        throw new Error("Email already exists");
      }
      return true;
    }),
];

module.exports = { updateProfileValidation };
