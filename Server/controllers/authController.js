import Admin from "../models/Admin.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

// Seed admin if not exists (simple startup seed)
const ensureAdminExists = async () => {
  const existing = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
  if (!existing) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, salt);
    await Admin.create({ email: process.env.ADMIN_EMAIL, passwordHash: hash });
    console.log("Admin user seeded:", process.env.ADMIN_EMAIL);
  }
};

ensureAdminExists().catch((err)=>console.error(err));

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ success:false, message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) return res.status(400).json({ success:false, message: "Invalid credentials" });

    const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: "8h" });
    res.json({ success:true, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success:false, message: "Server error" });
  }
};
