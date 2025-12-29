const User = require("../model/userModel");
// const bcrypt = require("bcrypt");
//Register user
const registerUser = async (req, res) => {
  try {
    const { firstname, lastname, email, isBreakforthMember } = req.body;

    if (!firstname || !lastname || !email || !isBreakforthMember) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    //checking if user exists by email
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    //hashing password
    // const hashedPassword = await bcrypt.hash(password, 10);

    // const verificationToken = Math.floor(100000 + Math.random() * 900000);

    const user = await User.create({
      firstname,
      lastname,
      email,
      isBreakforthMember,
      verificationId: Math.floor(100000 + Math.random() * 900000),
    });

    //jwt
    // generateTokenAndSetCookie(res, user._id);

    // await sendVerificationEmail(user.email, verificationToken);

    res.status(201).json({
      success: true,
      message: "Registration successful",
      user: {
        ...user._doc,
      },
    });
    console.log("User registered:", user.email);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = registerUser;
