
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export default async (req, res, next) => {
  if (!req.headers.authorization)
    return res.status(401).json({ message: "No token" });

  const token = req.headers.authorization.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = await User.findById(decoded.id).select("-password");
  next();
};
