# 🏛️ Complaint Registration & Management Portal

> **A comprehensive, full-stack solution for efficiently reporting, tracking, and resolving community or organizational complaints.**

---

## 📖 Table of Contents
1. [Project Overview](#-project-overview)
2. [How It Works (Workflow)](#-how-it-works-workflow)
3. [Key Features](#-key-features)
4. [Technical Architecture](#-technical-architecture)
5. [User Guide](#-user-guide)
6. [Admin Guide](#-admin-guide)
7. [Installation & Setup](#-installation--setup)
8. [API Documentation](#-api-documentation)
9. [Project Structure](#-project-structure)
10. [Project Structure Deep Dive](#-project-structure-deep-dive)

---

## 🌟 Project Overview

The **Complaint Registration Portal** is a web-based application designed to bridge the gap between residents/users and administration. In many organizations or residential complexes, reporting issues (like broken streetlights, water leakage, etc.) is a manual, unorganized process. This portal digitizes that workflow, allowing for **transparent**, **trackable**, and **efficient** issue resolution.

**Core Mission:** To provide a seamless interface for users to voice concerns and a powerful dashboard for administrators to act on them.

---

## 🔄 How It Works (Workflow)

The application follows a simple but robust lifecycle for every complaint:

1.  **Submission:** A user visits the portal (Home Page) and fills out a form. They specify the *Type* (e.g., Electricity), provide a *Description*, their *Contact Info*, and optionally upload a *Photo* as proof.
2.  **Processing:** The system strictly validates the input. If valid, the text data is stored in the database, and the image is securely saved on the server. The status is set to **"Pending"** by default.
3.  **Review:** Only an authorized Admin can log in to the secure Admin Panel. They see all "Pending" complaints sorted by date.
4.  **Action:** The Admin reviews the complaint. They can:
    *   Change status to **"In Progress"** (indicating work has started).
    *   Add **Remarks** (e.g., "Technician assigned").
    *   Mark as **"Resolved"** when the issue is fixed.
5.  **Closure:** The User can track these updates in their "My Complaints" dashboard using their contact number, ensuring they are always in the loop.

---

## 🚀 Key Features

### 👤 For Users
*   **Easy Submission Form:** A clean, animated UI to report issues within seconds.
*   **Visual Evidence:** Support for uploading image files (`.jpg`, `.png`, etc.) to provide context to the admin.
*   **Categorization:** Complaints are categorized (Electricity, Water, Maintenance, Other) for better sorting.
*   **Real-time Tracking:** Users can see if their complaint is *Pending*, *In Progress*, or *Resolved*.
*   **Mobile Responsive:** The interface works perfectly on smartphones (`Home.jsx` creates a responsive card layout).

### 🛡️ For Administrators
*   **Secure Authentication:** JWT-based login system ensuring only authorized personnel access the dashboard.
*   **Centralized Dashboard:** A bird's-eye view of all issues.
*   **status Management:** One-click updates to change complaint status.
*   **Search & Filter:** Advanced searching capabilities to find complaints by type, contact info, or description keywords.

---

## 🏗️ Technical Architecture

This project is built as a **Monorepo** containing both the Client (Frontend) and Server (Backend).

### **Frontend (The Client)**
*   **Engine:** [React 19](https://react.dev/) - The latest version of the library for building user interfaces.
*   **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS framework for rapid, responsive design with custom animations (e.g., `animate-[slideDown]`).
*   **Routing:** React Router v7 - Handles navigation between Home, User Dashboard, and Admin Login/Panel.
*   **Communication:** Axios - Handles HTTP requests to the backend server.
*   **Build Tool:** Vite - Ensures lightning-fast development servers and optimized production builds.

### **Backend (The Server)**
*   **Runtime:** Node.js & Express.js - A robust REST API architecture.
*   **Database:** MongoDB & Mongoose - NoSQL database for flexible schema design (storing complaints and admin users).
*   **Authentication:** `jsonwebtoken` (JWT) for secure session management and `bcryptjs` for password hashing.
*   **File Storage:** `multer` - Middleware for handling `multipart/form-data`, specifically for saving uploaded complaint images to the disk (`/uploads`).

---

## 📘 User Guide

1.  **Navigating Home:**
    *   Open the website. The landing page immediately shows the **"Submit a Complaint"** form.
2.  **Submitting a Complaint:**
    *   **Complaint Type:** specific category from the dropdown (Start typing or select `Electricity`, `Water`, etc.).
    *   **Description:** Write a detailed note about the problem (max length enforced by UI/Backend).
    *   **Contact:** Enter your phone or email. *Note: This is used to track your complaint later.*
    *   **Image:** Click "Upload Photo" to attach a picture of the issue.
    *   Click **Submit**. You will see a success animation and ripple effect on the button.
3.  **Tracking:**
    *   Go to the **"My Complaints"** tab in the navigation.
    *   Your complaints (filtered by your contact info) will appear with their current status color-coded (Yellow for Pending, Blue for In Progress, Green for Resolved).

---

## 🔐 Admin Guide

1.  **Accessing the Panel:**
    *   Click the **"Admin"** link in the navigation bar.
    *   You will be greeted with a Login screen.
2.  **Login:**
    *   Enter the Admin Email and Password (configured in your `.env` file).
    *   *Security Note:* If the credentials are correct, a secure Token is stored in your browser to keep you logged in.
3.  **Managing Complaints:**
    *   Once logged in, you see the **Admin Dashboard**.
    *   Each complaint card shows the image, description, and user contact.
    *   **Action:** Use the status dropdown to change `Pending` -> `In Progress` -> `Resolved`.
    *   **Remarks:** Type a note in the "Remarks" box and click Update to notify the user of specific details (e.g., "Part ordered, arriving Tuesday").
    *   **Search:** Use the top search bar to find old complaints or filter by specific types.

---

## 💻 Installation & Setup

Follow these steps to run the project locally on your machine.

### Prerequisites
*   [Node.js](https://nodejs.org/) (v16 or higher)
*   [MongoDB](https://www.mongodb.com/try/download/community) installed locally OR a MongoDB Atlas cloud account.

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd ComplainRegPortal
```

### Step 2: Backend Setup
The server handles the API and database connections.

1.  Navigate to the server folder:
    ```bash
    cd Server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  **Environment Configuration**: Create a file named `.env` in the `Server/` folder and add:
    ```env
    MONGO_URI=mongodb://localhost:27017/complain_db  # Or your Atlas URI
    PORT=5000
    JWT_SECRET=supersecretkey_change_this
    ADMIN_EMAIL=admin@admin.com
    ADMIN_PASSWORD=admin123
    ```
    *(The system will automatically create this admin user if they don't exist).*
4.  Start the Server:
    ```bash
    npm start
    ```
    *Output should say: "Server running on 5000" and "MongoDB connected".*

### Step 3: Frontend Setup
The client is the visual interface.

1.  Open a **new terminal** (keep the server running).
2.  Navigate to the client folder:
    ```bash
    cd client
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Start the Development Server:
    ```bash
    npm run dev
    ```
5.  Open your browser to `http://localhost:5173` (or the port shown in terminal).

---

## 📡 API Documentation

If you want to integrate this backend with a mobile app or another service, here are the endpoints:

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/complaints` | Submit a new complaint. Expects `multipart/form-data` with `type`, `description`, `contact`, and optional `image` file. | Public |
| **GET** | `/api/complaints` | Fetch all complaints. Supports query params `?search=keyword` or `?status=Pending`. | Public (for now) / Admin |
| **GET** | `/api/complaints/my` | Fetch complaints for a specific user. Query param `?contact=...` required. | Public |
| **PUT** | `/api/complaints/:id` | Update status or remarks. Body: `{ "status": "Resolved", "remarks": "Done" }`. | **Admin Only** (Auth Header Required) |
| **POST** | `/api/admin/login` | Authenticate admin. Returns `{ token: "..." }`. | Public |

---

## 📂 Project Structure

A high-level overview of the file organization:

```bash
ComplainRegPortal/
├── client/                 # Frontend Application (React + Vite)
│   ├── public/             # Static assets
│   ├── src/
│   │   ├── components/     # UI Components (ComplaintForm, AdminDashboard, etc.)
│   │   ├── pages/          # Main Pages (Home, AdminPanel, UserDashboard)
│   │   ├── api.js          # Axios configuration & API service
│   │   ├── App.jsx         # Main Application Component & Routing
│   │   └── main.jsx        # Frontend Entry Point
│   ├── index.html          # HTML Entry Point
│   ├── package.json        # Frontend Dependencies
│   └── vite.config.js      # Vite Configuration
│
├── Server/                 # Backend API (Node.js + Express)
│   ├── controllers/        # Request Handlers (Logic for Complaints & Auth)
│   ├── models/             # Database Schemas (Mongoose Models)
│   ├── routes/             # API Route Definitions
│   ├── middlewares/        # Custom Middleware (Auth, File Uploads)
│   ├── uploads/            # Local storage directory for user images
│   ├── server.js           # Backend Entry Point (Server setup & DB connect)
│   └── package.json        # Backend Dependencies
│
└── README.md               # Project Documentation
```

## 📂 Project Structure Deep Dive

*   **`client/src/components/ComplaintForm.jsx`**:
    *   The heart of the user experience.
    *   Handles form state, file selection, and sends data to the server using `FormData`.
    *   Contains the "Pulse" and "Shine" animation logic for the submit button.
*   **`Server/models/Complaint.js`**:
    *   Defines the Mongoose schema.
    *   Enforces that `type`, `description`, and `contact` are required.
    *   Sets default status to `"Pending"`.
*   **`Server/controllers/complaintController.js`**:
    *   `getAllComplaints`: Implements the `regex` search logic allowing admins to fuzzy-search by contact or description.
    *   `createComplaint`: Handles the link between the database entry and the uploaded filename.

---

*Documentation generated by **Antigravity** (Google DeepMind Agentic Assistant).*
