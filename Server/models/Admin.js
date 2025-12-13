import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true } // store hashed pw
});

export default mongoose.model("Admin", AdminSchema);
