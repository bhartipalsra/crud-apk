/**
 * @desc    Restrict access to admin users only
 * @access  Middleware
 */
module.exports = (req, res, next) => {
  // Ensure user data exists (set by auth middleware)
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized access" });
  }

  // Check admin role
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin access only",
    });
  }

  next();
};
