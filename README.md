# ⚡ GigFlow — Smart Leads Dashboard

> A full-stack hiring pipeline management system built for the ServiceHive Full Stack Development Internship assignment.

![GigFlow Dashboard](https://img.shields.io/badge/status-production--ready-34d399?style=flat-square&labelColor=111318)
![Stack](https://img.shields.io/badge/stack-React%20%7C%20Node.js%20%7C%20MongoDB-6C63FF?style=flat-square&labelColor=111318)
![Auth](https://img.shields.io/badge/auth-JWT-22d3ee?style=flat-square&labelColor=111318)

---

## 🎯 Features

### Core
- **Kanban Pipeline** — Drag-stage leads through Applied → Screening → Interview → Offer → Hired
- **Lead Management** — Full CRUD with fit score, tags, source tracking, and stage history
- **JWT Authentication** — Secure login/register with role-based access (admin, recruiter, viewer)
- **Smart Stats** — Real-time dashboard metrics (total leads, pipeline count, interviews, hired)
- **Notes System** — Per-lead timestamped notes with author tracking
- **Search & Filter** — Full-text search + filter by stage, source, and tags

### Technical Highlights
- Stage transition history log (who changed what, when)
- Soft delete (archive) to preserve data integrity
- MongoDB aggregation pipeline for dashboard stats
- Axios interceptors for automatic JWT injection + 401 handling
- Protected routes on both frontend and backend
- Input validation with `express-validator`

---

## 🛠 Tech Stack

| Layer      | Technology                         |
|------------|------------------------------------|
| Frontend   | React 18, Vite, React Router v6    |
| Styling    | Custom CSS with glassmorphism theme|
| Charts     | Recharts                           |
| Backend    | Node.js, Express.js                |
| Database   | MongoDB + Mongoose ODM             |
| Auth       | JWT (jsonwebtoken) + bcryptjs      |
| Validation | express-validator                  |
| HTTP Client| Axios (with interceptors)          |

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js >= 18
- MongoDB running locally (or a MongoDB Atlas URI)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/gigflow.git
cd gigflow
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env with your MONGO_URI and JWT_SECRET
npm install
npm run seed   # Seeds the DB with sample leads + admin user
npm run dev    # Starts on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd frontend
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api (already set)
npm install
npm run dev    # Starts on http://localhost:5173
```

### 4. Login
```
Email:    ritik@servicehive.tech
Password: Admin@123
```

---

## 📁 Project Structure

```
gigflow/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Register, login, profile
│   │   ├── leadsController.js    # Full CRUD + stage + notes
│   │   └── statsController.js   # Dashboard aggregations
│   ├── middleware/
│   │   └── auth.js               # JWT protect + adminOnly
│   ├── models/
│   │   ├── Lead.js               # Lead schema with history
│   │   └── User.js               # User schema + bcrypt
│   ├── routes/
│   │   ├── auth.js
│   │   ├── leads.js
│   │   ├── stages.js
│   │   └── stats.js
│   ├── seed.js                   # Database seeder
│   ├── server.js                 # Express app entry
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axios.js          # Configured Axios instance
    │   ├── components/
    │   │   ├── Layout.jsx        # Sidebar + navigation
    │   │   ├── LeadCard.jsx      # Pipeline kanban card
    │   │   ├── LeadModal.jsx     # Create/edit modal
    │   │   └── StatsCard.jsx     # Metric card
    │   ├── context/
    │   │   └── AuthContext.jsx   # Auth state management
    │   ├── hooks/
    │   │   └── useLeads.js       # Leads data + mutations
    │   ├── pages/
    │   │   ├── Dashboard.jsx     # Main dashboard
    │   │   ├── Login.jsx         # Auth page
    │   │   └── Leads.jsx         # Full leads table view
    │   ├── App.jsx               # Routing + protected routes
    │   ├── index.css             # Global styles
    │   └── main.jsx              # React entry
    ├── index.html
    └── .env.example
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint             | Description         | Auth |
|--------|----------------------|---------------------|------|
| POST   | `/api/auth/register` | Create account      | ❌   |
| POST   | `/api/auth/login`    | Login → JWT token   | ❌   |
| GET    | `/api/auth/me`       | Get current user    | ✅   |
| PUT    | `/api/auth/profile`  | Update profile      | ✅   |

### Leads
| Method | Endpoint                  | Description               | Auth |
|--------|---------------------------|---------------------------|------|
| GET    | `/api/leads`              | List leads (filter/page)  | ✅   |
| POST   | `/api/leads`              | Create lead               | ✅   |
| GET    | `/api/leads/:id`          | Get single lead           | ✅   |
| PUT    | `/api/leads/:id`          | Update lead               | ✅   |
| DELETE | `/api/leads/:id`          | Archive lead (soft delete)| ✅   |
| PATCH  | `/api/leads/:id/stage`    | Move stage (logs history) | ✅   |
| POST   | `/api/leads/:id/notes`    | Add note to lead          | ✅   |

### Stats & Stages
| Method | Endpoint         | Description              | Auth |
|--------|------------------|--------------------------|------|
| GET    | `/api/stats`     | Dashboard aggregations   | ✅   |
| GET    | `/api/stages`    | List available stages    | ✅   |

### Query Parameters (GET /api/leads)
```
?stage=Screening
?source=LinkedIn
?search=react developer
?tag=Node.js
?page=1&limit=20
?sortBy=fitScore&order=desc
```

---

## 🗃 Database Schema

### Lead
```js
{
  name, email, phone, role,
  source: ['LinkedIn', 'Referral', 'Indeed', 'Direct', 'Other'],
  stage:  ['Applied', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected'],
  fitScore: Number (0–100),
  tags: [String],
  resumeUrl: String,
  notes: [{ text, createdBy, createdAt }],
  stageHistory: [{ from, to, changedBy, changedAt }],  // ← audit trail
  assignedTo: User ref,
  interviewDate: Date,
  isArchived: Boolean,
}
```

### User
```js
{
  name, email,
  password,  // bcrypt hashed, stripped from JSON output
  role: ['admin', 'recruiter', 'viewer'],
}
```

---

## 🎨 Design Decisions

- **Glassmorphism dark theme** — professional, modern, stands out in Loom recordings
- **Kanban layout** — visual pipeline status at a glance (industry standard for ATS)
- **Fit score bar** — quick visual assessment of candidate match
- **Stage history** — full audit trail for compliance and process analysis
- **Soft delete** — archived leads are hidden but preserved; data integrity over hard deletes
- **Custom hook (useLeads)** — all leads state and mutations in one reusable hook; clean separation of concerns

---

## 👨‍💻 Author

**Submitted for:** ServiceHive Full Stack Development Internship Assignment  
**Assignment:** GigFlow – Smart Leads Dashboard  
**Deadline:** May 18, 2026
