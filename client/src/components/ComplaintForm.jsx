import { useState } from "react";
import API from "../api";

export default function ComplaintForm() {
  const [form, setForm] = useState({
    type: "",
    description: "",
    contact: "",
    image: null
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setForm({ ...form, image: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("type", form.type);
      data.append("description", form.description);
      data.append("contact", form.contact);
      if (form.image) data.append("image", form.image);

      await API.post("/complaints", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Complaint submitted!");

      setForm({ type: "", description: "", contact: "", image: null });

    } catch (err) {
      console.error(err);
      alert("Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg w-full mx-auto bg-white p-8 rounded-2xl shadow-xl transition-all duration-500 hover:shadow-2xl animate-[fadeIn_0.6s_ease]">

      <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center tracking-wide animate-[slideDown_0.5s_ease]">
        Submit a Complaint
      </h2>

      {/* Complaint Type */}
      <div className="mb-5">
        <label className="block mb-1 text-gray-700 font-medium">Complaint Type</label>
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-400 outline-none transition-all">
          <option value="">Select</option>
          <option>Electricity</option>
          <option>Maintenance</option>
          <option>Water</option>
          <option>Other</option>
        </select>
      </div>

      {/* Description */}
      <div className="mb-5">
        <label className="block mb-1 text-gray-700 font-medium">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded-lg bg-gray-50 h-28 resize-none focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        />
      </div>

      {/* Contact */}
      <div className="mb-5">
        <label className="block mb-1 text-gray-700 font-medium">
          Contact (email or phone)
        </label>
        <input
          name="contact"
          value={form.contact}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        />
      </div>

      {/* Image Upload */}
      <div className="mb-6">
        <label className="block mb-1 text-gray-700 font-medium">Upload Photo (optional)</label>
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          className="w-full text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full relative overflow-hidden py-3 rounded-lg font-semibold tracking-wide text-white
    bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800
    shadow-lg border border-blue-500/60 hover:border-blue-400 transition-all duration-300 ease-in-out transform hover:scale-[1.05] active:scale-[0.97]
    disabled:opacity-70 disabled:cursor-not-allowed

    hover:shadow-[0_0_20px_4px_rgba(37,99,235,0.5)]
    animate-[pulse_2.2s_ease-in-out_infinite]"
      >
        {/* Ripple */}
        <span className="absolute inset-0 bg-blue-400/20 scale-0 hover:scale-150 transition-transform duration-700" />

        {/* Shine */}
        <span className="absolute inset-0 bg-white/20 translate-x-[-150%] skew-x-45 animate-[shine_2s_infinite]">
        </span>

        {/* Text */}
        <span className="relative z-10">
          {loading ? "Submitting..." : "Submit Complaint"}
        </span>
      </button>

    </form>
  );
}

