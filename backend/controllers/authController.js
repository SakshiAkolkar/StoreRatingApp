const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {

  try {

const {
  name,
  email,
  password,
  address
} = req.body;

const cleanName = name?.trim();
const cleanEmail = email?.trim();
const cleanAddress = address?.trim();
    // Name Validation
    if (
      name.length < 20 ||
      name.length > 60
    ) {
      return res.status(400).json({
        message:
          "Name must be between 20 and 60 characters"
      });
    }

    // Address Validation
    if (address.length > 400) {
      return res.status(400).json({
        message:
          "Address must be less than 400 characters"
      });
    }

    // Email Validation
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid Email"
      });
    }

    // Password Validation
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[@$!%*?&]).{8,16}$/;

    if (
      !passwordRegex.test(password)
    ) {
      return res.status(400).json({
        message:
          "Password must contain uppercase, special character and length 8-16"
      });
    }

    const existingUser =
      await User.findOne({
        where: { email }
      });

    if (existingUser) {
      return res.status(400).json({
        message:
          "Email already exists"
      });
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    const user =
      await User.create({
        name,
        email,
        password:
          hashedPassword,
        address,
        role: "USER"
      });

    res.status(201).json({
      message:
        "Registration Successful",
      user
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message
    });

  }
};
const bcrypt = 
exports.login = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;

    const user =
      await User.findOne({
        where: { email }
      });

    if (!user) {
      return res.status(404).json({
        message:
          "User not found"
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(401).json({
        message:
          "Invalid Password"
      });
    }

    const token =
      jwt.sign(
        {
          id: user.id,
          role: user.role
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d"
        }
      );

    res.status(200).json({
      token,
      user
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message
    });

  }
};

exports.changePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { oldPassword, newPassword } = req.body;

    const user = await User.findByPk(userId);

    const isMatch = await bcrypt.compare(oldPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Old password incorrect" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    await User.update(
      { password: hashed },
      { where: { id: userId } }
    );

    res.json({ message: "Password updated" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};