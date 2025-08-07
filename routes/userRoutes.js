// routes/users.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const User = require("../models/UserModel");
const { updateProfileValidation } = require("../validations/userValidation");
const {
  asyncHandler,
  validate,
  CustomError,
} = require("../middleware/errorHandler");
const authMiddleware = require("../middleware/auth");
const router = express.Router();

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new CustomError("Only images are allowed", 400), false);
  }
};

const storage = multer.diskStorage({
  destination: "./uploads/",
  filename: (req, file, cb) => {
    cb(null, `${req.user.id}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

/**
 * @swagger
 * /users/profile-picture:
 *   post:
 *     summary: Upload a profile picture
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               profilePicture:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Profile picture uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 url:
 *                   type: string
 *       400:
 *         description: Invalid file format or size
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/profile-picture",
  authMiddleware,
  upload.single("profilePicture"),
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    user.profilePicture = `/uploads/${req.file.filename}`;
    await user.save();
    res.json({ message: "Profile picture uploaded", url: user.profilePicture });
  })
);

/**
 * @swagger
 * /users/profile:
 *   put:
 *     summary: Update user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 user:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     email:
 *                       type: string
 *                     name:
 *                       type: string
 *                     role:
 *                       type: string
 *                     profilePicture:
 *                       type: string
 *       400:
 *         description: Validation failed or email already exists
 *       401:
 *         description: Unauthorized
 */
router.put(
  "/profile",
  authMiddleware,
  updateProfileValidation,
  validate,
  asyncHandler(async (req, res) => {
    const { name, email } = req.body;
    const user = await User.findById(req.user.id);
    user.name = name || user.name;
    user.email = email || user.email;
    await user.save();
    res.json({ message: "Profile updated", user });
  })
);

module.exports = router;
