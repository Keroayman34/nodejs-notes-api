import User from "../Database/Models/user.model.js";

export const checkEmail = async (req, res, next) => {
  const { email } = req.body;

  const userExists = await User.findOne({ email });

  // Signup case
  if (req.path === "/signup") {
    if (userExists) {
      return res.status(409).json({ message: "Email already registered" });
    }
    return next();
  }

  // Signin case
  if (!userExists) {
    return res.status(404).json({ message: "Account not found" });
  }

  req.userFromDB = userExists;
  next();
};
