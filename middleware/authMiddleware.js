const jwt = require("jsonwebtoken");

/**
 * @desc    Protect routes using JWT authentication
 * @access  Middleware
 */
exports.protect = async (req, res, next) => {
  console.log("Protect middleware triggered");

  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded JWT:", decoded);

    req.user = decoded;

    next();
  } catch (error) {
  if (error.name === "TokenExpiredError") {
    return res.status(401).json({
      message: "Access token expired",
    });
  }

  return res.status(401).json({
    message: "Invalid token",

    });
  }
};


/**
 * @desc    Authorize user based on role
 * @access  Middleware
 */
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `User role ${req.user.role} is not authorized to access this route`,
      });
    }
    next();
  };
};
