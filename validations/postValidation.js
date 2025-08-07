const { body } = require("express-validator");

const createPostValidation = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage("Title must be between 5 and 100 characters"),
  body("content")
    .notEmpty()
    .withMessage("Content is required")
    .trim()
    .isLength({ min: 10 })
    .withMessage("Content must be at least 10 characters"),
];

module.exports = { createPostValidation };
