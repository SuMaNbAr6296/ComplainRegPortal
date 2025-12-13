import Complaint from "../models/Complaint.js";

export const createComplaint = async (req, res) => {
  try {
    const { type, description, contact } = req.body;
    const image = req.file ? req.file.filename : null;
    const complaint = await Complaint.create({ type, description, contact, image });
    res.status(201).json(complaint);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllComplaints = async (req, res) => {
  try {
    const { search, status } = req.query;
    const filter = {};
    if (status && status !== "All") filter.status = status;
    if (search) {
      filter.$or = [
        { type: { $regex: search, $options: "i" } },
        { contact: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }
    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, remarks } = req.body;
    const updated = await Complaint.findByIdAndUpdate(id, { status, remarks }, { new: true });
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMyComplaints = async (req, res) => {
  // Optional: if you implement user accounts, filter by user id.
  // For now, return all or allow query by contact
  try {
    const { contact } = req.query;
    const filter = {};
    if (contact) filter.contact = contact;
    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
