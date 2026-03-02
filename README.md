# 🌱 Spoorthy NGO Website

A complete full-stack NGO website with React frontend, Node.js/Express backend, and an Admin Panel.

## 🚀 Quick Start

### 1. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env with your settings
npm install
npm run dev
# Runs on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

### 3. Admin Login
- URL: `http://localhost:3000/admin`
- Username: `admin`
- Password: `spoorthy@2024`

## 📋 Features

### Public Website
- 🏠 Home with auto-sliding hero banner (managed from admin)
- 📋 About, Mission, Vision, Objectives
- 👥 Committee Members
- 📌 Activities with category filter
- 🚀 Projects (Ongoing + Completed)
- 💰 Donate page with UPI QR Code
- 🙋 Volunteer Registration
- 🏅 Donor Wall
- 🖼️ Photo Gallery with lightbox
- 📰 Paper Media Gallery
- 📂 Project Reports (year-wise)
- 📜 Official Releases & Disclosures

### Admin Panel (`/admin`)
- 🖼️ **Hero Slides** – Upload/manage homepage banner images
- 🚀 Projects management
- 📌 Activities management
- 📷 Gallery management
- 🙋 Volunteer applications
- 🏅 Donor management
- 📂 Reports upload
- 📰 Paper Media management
- 👥 Committee management
- ⚙️ **Settings** – UPI ID, QR Code upload, Org info, Legal details

## 🔧 Tech Stack
- **Frontend**: React 18, React Router 6
- **Backend**: Node.js, Express 4
- **Auth**: JWT
- **File Upload**: Multer
- **Notifications**: React Hot Toast

## 📁 Project Structure
```
spoorthy/
├── frontend/          # React app
│   └── src/
│       ├── pages/     # All pages + admin/
│       ├── components/# Navbar, Footer
│       ├── context/   # AuthContext
│       └── utils/     # API helper
├── backend/           # Express API
│   ├── routes/        # All API routes
│   ├── middleware/    # Auth, Upload
│   └── uploads/       # Uploaded files
└── README.md
```

## 🔐 Security Notes
- Change admin credentials in `.env` before deployment
- Enable HTTPS/SSL in production
- Use MongoDB for production (replace in-memory store)
- Set proper CORS origins in production
