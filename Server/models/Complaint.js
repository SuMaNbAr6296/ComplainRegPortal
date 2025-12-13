import mongoose from "mongoose";

const ComplaintSchema = new mongoose.Schema({
  type: { type: String, required: true },
  description: { type: String, required: true },
  contact: { type: String, required: true },
  image: { type: String }, // filename stored
  status: { type: String, enum: ["Pending","In Progress","Resolved"], default: "Pending" },
  remarks: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Complaint", ComplaintSchema);
