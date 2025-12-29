const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    isBreakforthMember: { type: String, required: true, default: false },
    verificationId: { type: String },

    // password: { type: String, required: true },

    // lastLogin: { type: Date, default: Date.now },
    // isVerified: { type: Boolean, default: false },
    // resetPasswordToken: { type: String },
    // resetPasswordExpiresAt: { type: Date },
    // verificationToken: { type: String },
    // verificationTokenExpiresAt: { type: Date },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema, "users");

module.exports = User;
