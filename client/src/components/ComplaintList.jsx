import React from "react";

export default function ComplaintList({ complaints }) {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-6">
        No complaints found
      </div>
    );
  }

  return (
    <div className="space-y-4 mt-6">
      {complaints.map((c) => (
        <div
          key={c._id}
          className="bg-white shadow-md p-4 rounded-lg border border-gray-200"
        >
          <div className="flex justify-between items-start">
            {/* Left */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {c.type}
              </h3>

              <p className="text-gray-700 mt-2">{c.description}</p>

              <div className="mt-3 text-sm text-gray-600">
                <strong>Contact:</strong> {c.contact}
              </div>

              <div className="mt-1 text-sm text-gray-500">
                <strong>Date:</strong>{" "}
                {new Date(c.createdAt).toLocaleString()}
              </div>

              <div className="mt-1 text-sm">
                <strong>Status:</strong>{" "}
                <span
                  className={`px-2 py-1 rounded text-white ${
                    c.status === "Pending"
                      ? "bg-yellow-500"
                      : c.status === "In Progress"
                      ? "bg-blue-600"
                      : "bg-green-600"
                  }`}
                >
                  {c.status}
                </span>
              </div>
            </div>

            {/* Right (Image) */}
            {c.image && (
              <img
                src={`http://localhost:5000/uploads/${c.image}`}
                alt="complaint"
                className="w-24 h-24 object-cover rounded-md border ml-4"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
