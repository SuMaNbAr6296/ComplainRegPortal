import express from "express";
import { createComplaint, getAllComplaints, updateComplaint, getMyComplaints } from "../controllers/complaintController.js";
import { upload } from "../middlewares/upload.js";
import { authenticate } from "../middlewares/auth.js";

const router = express.Router();


router.post("/", upload.single("image"), createComplaint);  // Public: create complaint (multipart/form-data)

router.get("/", getAllComplaints); // Public: view complaints (optionally filtered)

router.get("/my", getMyComplaints); // Optionally: user-specific view (by contact)

router.put("/:id", authenticate, updateComplaint);  // Protected: update status (admin)

export default router;
