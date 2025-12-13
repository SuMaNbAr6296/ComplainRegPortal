import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import axios from "axios"; // Import axios to check for cancel errors

const API_BASE_URL = "http://localhost:5000";

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const navigate = useNavigate(); // Initialize navigate

  const fetchComplaints = useCallback(
    async (signal) => {
      try {
        const res = await API.get("/complaints", {
          params: { status: filter, search },
          signal,         // Pass the AbortController's signal to the request
        });
        setComplaints(res.data);
      } catch (err) {
        // Check for cancel errors
        if (axios.isCancel(err) || err.name === "AbortError") {
          console.log("Fetch aborted");
        } else {
          console.error(err);
        }
      }
    },
    [filter, search]
  );

  // The dependency is the memoized function
  useEffect(() => {
    const controller = new AbortController();

    const timerId = setTimeout(() => {
      fetchComplaints(controller.signal);
    }, 500); // 500ms debounce time

    // Return The cleanup function
    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [fetchComplaints]);

  // Update complaint status
  const updateStatus = async (id, newStatus) => {
    try {
      await API.put(`/complaints/${id}`, { status: newStatus });

      fetchComplaints(new AbortController().signal);
    } catch (err) {
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/admin");
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Admin Dashboard</h2>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* Filters */}
      <div className="flex justify-between items-center mb-4">
        <div className="space-x-2">
          {["All", "Pending", "In Progress", "Resolved"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-1 rounded ${filter === s
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-gray-300"
                }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Search by type, contact, desc..."
            className="border p-2 rounded w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="px-4 py-2 text-left">Type</th>
              <th className="px-4 py-2 text-left">Description</th>
              <th className="px-4 py-2 text-left">Contact</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Image</th>
              <th className="px-4 py-2 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {complaints.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-4 text-gray-500">
                  No complaints found
                </td>
              </tr>
            ) : (
              complaints.map((c) => (
                <tr key={c._id} className="border-b">
                  <td className="px-4 py-2">{c.type}</td>
                  <td className="px-4 py-2">{c.description}</td>
                  <td className="px-4 py-2">{c.contact}</td>
                  <td className="px-4 py-2">
                    {new Date(c.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-2 font-semibold">{c.status}</td>
                  <td className="px-4 py-2">
                    {c.image ? (
                      <img
                        // --- ACCESSIBILITY ---
                        src={`${API_BASE_URL}/uploads/${c.image}`}
                        alt={`Complaint: ${c.type}`}

                        className="w-20 h-20 object-cover rounded"
                      />
                    ) : (
                      "N/A"
                    )}
                  </td>
                  <td className="px-4 py-2 space-x-2">
                    {c.status === "Pending" && (
                      <button
                        onClick={() => updateStatus(c._id, "In Progress")}
                        className="bg-green-500 text-white px-3 py-1 rounded"
                      >
                        Start
                      </button>
                    )}
                    {c.status !== "Resolved" && (
                      <button
                        onClick={() => updateStatus(c._id, "Resolved")}
                        className="bg-blue-600 text-white px-3 py-1 rounded"
                      >
                        Resolve
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}