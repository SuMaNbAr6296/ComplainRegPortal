import { useState } from "react";
import API from "../api";
import ComplaintList from "../components/ComplaintList";

export default function UserDashboard() {
  const [contact, setContact] = useState("");
  const [complaints, setComplaints] = useState([]);

  const fetchComplaints = async () => {
    if (!contact) return; // prevent empty search
    try {
      const res = await API.get("/complaints/my", {
        params: { contact },
      });
      setComplaints(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchComplaints();
  };

  return (
    <div className="max-w-4xl mx-auto mt-8">

      <h1 className="text-2xl font-bold mb-6">My Complaints</h1>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="flex gap-3 items-center bg-white p-4 rounded-lg shadow"
      >
        <input
          type="text"
          placeholder="Enter your Email or Phone"
          className="border p-2 rounded w-full"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </form>

      {/* Complaint List */}
      <ComplaintList complaints={complaints} />
    </div>
  );
}
