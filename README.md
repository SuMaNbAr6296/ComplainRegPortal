# 🛠️ Complaint Registration Portal  
🚀 *MERN Stack Full-Stack Application*

---

## ✨ Project Overview

The **Complaint Registration Portal** is a full-stack web application that allows users to register service-related complaints such as **Electricity, Water, Maintenance**, and other issues.  
Administrators can efficiently manage complaints, track progress, and update statuses through a secure dashboard.

🎯 This project is built as per the assignment requirements and demonstrates real-world MERN stack development.

---

## 👤 User Features

### 📝 Complaint Registration
Users can submit a complaint with the following details:

- 🔽 **Complaint Type** (Dropdown)
- 🧾 **Description**
- 📞 **Contact Information** (Email or Phone)
- 🖼️ **Optional Image Upload** (as evidence)

📌 **On Submission:**
- Complaint is saved in **MongoDB**
- Default complaint status → **🟡 Pending**

---

### 📊 View Complaints *(Bonus Feature)*
- 👤 Users can view their submitted complaints  
- 🔄 Users can track complaint status updates in **real time**

---

## 🧑‍💼 Admin Features

### 🔐 Admin Login
- Secure admin authentication  
- 🔑 JWT-based protected routes  

---

### 📋 Admin Dashboard
Admin can view all complaints in a structured table:

| Type | Description | Contact | Date | Status | Image | Action |
|----|------------|--------|------|-------|-------|--------|

---

### 🔄 Status Management
Admin can update complaint progress as:

🟡 Pending  ➜  🔵 In Progress  ➜  🟢 Resolved

---

### 🔍 Filter & Search
- Filter complaints by **status**
- Search complaints by **complaint type** or **contact information**

---

## 🔗 Backend API Endpoints

### ➕ Create Complaint


✔ Supports filtering & searching  
POST /api/complaints

📎 Uses `multipart/form-data`  
📷 Supports image upload  

---

### 📥 Get All Complaints (Admin)


GET /api/complaints

✔ Supports filtering & searching  

---

### 👤 Get User Complaints


GET /api/complaints/my?contact=value


---

### ✏️ Update Complaint Status (Admin)


PUT /api/complaints/:id

---

### 👤 Get User Complaints


🔐 JWT Protected  

---

## 🧪 API Testing

✅ All APIs tested using **Postman**  
✅ Image upload tested using `multipart/form-data`  
✅ Insert, fetch, search, and update operations verified  
✅ CORS enabled for smooth frontend–backend communication  

---

## 🧩 Frontend Components

| Component | Purpose |
|---------|--------|
| ComplaintForm.jsx | 📝 Submit complaint |
| ComplaintList.jsx | 📄 Display complaints |
| UserDashboard.jsx | 👤 Track complaints |
| AdminLogin.jsx | 🔐 Admin authentication |
| AdminDashboard.jsx | 🧑‍💼 Manage complaints |

---

## ⚙️ How to Run Locally

### 🔹 Backend
```bash
cd Server
npm install
npm run server


