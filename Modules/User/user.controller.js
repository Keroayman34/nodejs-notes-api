import User from "../../Database/Models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sendEmail from "../../Email/email.js";

export const signup = async (req, res) => {
  const newUser = await User.create(req.body);

  await sendEmail(newUser.email);

  newUser.password = undefined;

  res.status(201).json({
    message: "Account created successfully, please verify your email",
    user: newUser,
  });
};

export const signin = async (req, res) => {
  const user = req.userFromDB;

  const isPasswordValid = bcrypt.compareSync(req.body.password, user.password);

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Incorrect email or password",
    });
  }

  if (!user.isConfirmed) {
    return res.status(403).json({
      message: "Please verify your email first",
    });
  }

  const token = jwt.sign({ id: user._id, role: user.role }, "iti", {
    expiresIn: "1h",
  });

  res.status(200).json({
    message: "Login successful",
    token,
  });
};

export const verifyAccount = async (req, res) => {
  const { email } = req.params;

  jwt.verify(email, "myEmail", async (err, decodedEmail) => {
    if (err) {
      return res.status(401).json({
        message: "Invalid or expired verification token",
      });
    }

    await User.findOneAndUpdate({ email: decodedEmail }, { isConfirmed: true });

    res.status(200).json({
      message: "Account verified successfully",
    });
  });
};
