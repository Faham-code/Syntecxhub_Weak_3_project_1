import user from "../Model/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const registerUser = async (req, res) => {

  const { name, email, password } = req.body;

  try {

    const existingUser = await user.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newuser = new user({
      name,
      email,
      password: hashedPassword
    });

    await newuser.save();

    res.status(201).json({
      message: "User created successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};




export const loginUser = async (req, res) => {

  const { email, password } = req.body;

  try {

    const existingUser = await user.findOne({ email });

    if (!existingUser) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }


    // Generate JWT Token
    const token = jwt.sign(
      {
        id: existingUser._id
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );


    res.status(200).json({
      message: "Login successful",
      token
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};