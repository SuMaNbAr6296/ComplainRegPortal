import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import UserDashboard from "./pages/UserDashboard";
import AdminPanel from "./pages/AdminPanel";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <nav className="bg-white shadow p-4">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <NavLink to="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 rounded-full bg-linear-to-br from-blue-600 to-blue-800
      text-white flex items-center justify-center font-bold text-lg shadow-md group-hover:scale-110 transition-transform">
                C
              </div>
              <span className="text-xl font-bold text-gray-800 group-hover:text-blue-700 transition">
                Complaint Portal
              </span>
            </NavLink>

            <div className="flex items-center gap-3">
              <NavLink
                to="/"
                className={({ isActive }) => `px-4 py-2 rounded-lg text-sm font-medium transition-all
                   ${isActive ? "bg-blue-600 text-white shadow-md" : "text-gray-700 hover:bg-blue-100 hover:text-blue-700"}`
                }>
                Home
              </NavLink>

              <NavLink
                to="/user"
                className={({ isActive }) => `px-4 py-2 rounded-lg text-sm font-medium transition-all
                   ${isActive ? "bg-green-600 text-white shadow-md" : "text-gray-700 hover:bg-green-100 hover:text-green-700"}`
                }>
                My Complaints
              </NavLink>

              <NavLink
                to="/admin"
                className={({ isActive }) => `px-4 py-2 rounded-lg text-sm font-medium transition-all
                   ${isActive ? "bg-red-600 text-white shadow-md" : "text-gray-700 hover:bg-red-100 hover:text-red-700"}`
                }>
                Admin
              </NavLink>

            </div>
          </div>
        </nav>

        <main className="max-w-5xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/user" element={<UserDashboard />} />
            <Route path="/admin/*" element={<AdminPanel />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

