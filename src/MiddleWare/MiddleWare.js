import jwt from "jsonwebtoken";
import { userModel } from "../../models/user.model.js";
export const authMiddleware = async (req, res, next) => {
  const token = req.header("token");

  if (!token) {
    return res.status(401).json({ message: "Access Denied" });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = verified.userId; 
    req.userRole = verified.role; 

    const user = await userModel.findById(req.userId).select("-password"); 
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    console.log("verified",verified)
    console.log("userLog",user)
    req.user = user; 
    next();

  } catch (error) {
    console.error("Auth Middleware Error:", error);
    res.status(400).json({ message: "Invalid Token" });
  }
};

// Admin Middleware - للتحقق من الدور
export const allowRoles = (...roles) => 
  { return (req, res, next) => { if (!roles.includes(req.userRole)) return res.status(403).json({ message: "Access denied" }); next(); }; }; 