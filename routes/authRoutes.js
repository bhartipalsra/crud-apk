const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/authController");
const {
  registerValidation,
  loginValidation,
} = require("../validators/authValidator");
const validate = require("../middleware/validateRequest");

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post(
  "/register",
  registerValidation,
  validate,
  register
);

/**
 * @route   POST /api/auth/login
 * @desc    Login user & return JWT
 * @access  Public
 */
router.post(
  "/login",
  loginValidation,
  validate,
  login
);
const { refreshAccessToken } = require("../controllers/authController");
const { logout } = require("../controllers/authController");  
router.post("/refresh-token", refreshAccessToken);
router.post("/logout", logout);


module.exports = router;
