const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email address",
      ],
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false, // prevents password from being returned in queries
    },

    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user", // safer default
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    refreshToken: {
      type: String,
      select: false // prevents sending it accidentally
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
