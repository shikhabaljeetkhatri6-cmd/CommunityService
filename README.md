# 🌐 Digital Saathi (डिजिटल साथी / ਡਿਜੀਟਲ ਸਾਥੀ)
### Advanced Digital Literacy & Academic Support Platform
**Digital Literacy & Academic Support Cell (DLASC) — Community Service Project**

---

## 📌 Executive Summary & Project Purpose

**Digital Saathi** is an institutional digital inclusion and peer-academic support platform designed to bridge the digital divide for college students — specifically targeting first-generation learners, rural students, and Hindi/Punjabi-medium matriculates entering higher education.

First-year college students frequently encounter digital barriers: complex Learning Management Systems (LMS/Moodle), online university examination forms, high-stakes scholarship applications (NSP/State), digital library portals (DELNET, SWAYAM, NDLI), and cyber threats such as WhatsApp phishing links and OTP fee scams. 

Digital Saathi delivers a structured, beginner-friendly, and multilingual student companion that transforms digital anxiety into confident, independent academic participation.

---

## 🎯 Target Audience & Community Service Goals

| Target Metric | Initial Project Benchmark | Description |
| :--- | :--- | :--- |
| **Target Beneficiaries** | **50 – 100 Freshmen Students** | Focus on first-generation college students and rural admissions |
| **Supported Languages** | **3 Languages (EN, हिं, ਪੰ)** | Full interface and guide translations in English, Hindi, and Punjabi |
| **Core Domains Covered** | **6 Curricular Domains** | Portal/LMS, Forms, Library, Productivity, Coding, Digital Safety |
| **Reusable Guides** | **14+ Step-by-Step Guides** | Permanent modular knowledge base for upcoming student batches |
| **Help Desk Response** | **< 24 Hours Goal** | Volunteer peer support turnaround subject to mentor availability |

> *Note: In accordance with academic community service guidelines, all figures represent project goals and learning targets.*

---

## 🏗️ The DLASC 6-Stage Methodology

Digital Saathi was constructed following the formal community service framework:

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  UNDERSTAND  │ ──> │    DESIGN    │ ──> │    BUILD     │
│ Field Survey │     │ Multilingual │     │ Web Platform │
└──────────────┘     └──────────────┘     └──────────────┘
                                                 │
┌──────────────┐     ┌──────────────┐            ▼
│   EVALUATE   │ <── │   DELIVER    │ <── ┌──────────────┐
│ Pre vs Post  │     │ Workshops &  │     │     TEST     │
│ Assessment   │     │ Help Desk    │     │ Usability &  │
└──────────────┘     └──────────────┘     │ Accessibility│
                                          └──────────────┘
```

1. **Understand**: Identified pain points: students paying ₹200–400 per form at cyber cafes, failing to click "Submit for grading" on Moodle, and receiving scam fee links.
2. **Design**: Designed a navy blue & royal blue accessible UI system supporting Devanagari and Gurmukhi scripts with high contrast, light/dark modes, and a 1-on-1 peer volunteer help desk.
3. **Build**: Engineered a modular React (Vite) + Tailwind CSS + Node.js/Express full-stack application with relational data architecture.
4. **Test**: Tested cross-device responsiveness across smartphones, tablets, and campus lab computers.
5. **Deliver**: Integrated interactive sandboxes (zero-laptop coding, email builder, photo compression simulator, and phishing inspector).
6. **Evaluate**: Implemented a built-in **Pre-Training and Post-Training Digital Skills Evaluation Survey** and Recharts learning analytics.

---

## 💻 Technology Stack

### Frontend:
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom design tokens, modern glassmorphism, and accessible focus indicators
- **Navigation**: React Router v6 (`react-router-dom`)
- **Icons**: Lucide React
- **Data Visualizations**: Recharts (pre/post training radar/bar comparisons, quiz performance trends, module donut charts)
- **Typography**: Inter, Outfit, Noto Sans Devanagari (Hindi), Noto Sans Gurmukhi (Punjabi)
- **Micro-interactions**: Canvas Confetti

### Backend & API:
- **Runtime**: Node.js (v20+)
- **Server**: Express.js REST API architecture
- **Security**: Password hashing via `bcryptjs`, JWT session authorization via `jsonwebtoken`, CORS, and centralized error handling
- **Storage Layer**: Modular relational architecture:
  - Zero-config persistent JSON/SQLite store for out-of-the-box local execution
  - Production-ready MySQL DDL schema (`server/database/schema.sql`)

---

## 🗂️ Platform Pages & Architecture

Digital Saathi features **19 distinct pages** and interactive modules:

1. **Home (`/`)**: Hero with interactive live preview, Smart Guide Search with suggested pills, 6 core domain cards, 5-step methodology, announcements, and project targets.
2. **Learning Guides (`/guides`)**: Searchable knowledge library with category tabs, difficulty badges, read times, and completion tracking.
3. **Interactive Guide Reader (`/guides/:id`)**: Numbered step-by-step procedures, screenshot mockups, pro tips, mark as completed button, mini knowledge check quiz, and prev/next navigation.
4. **Portal & LMS Guide (`/guides/portal-lms`)**: Dedicated interactive focus page with simulated Moodle LMS, notes download, assignment submission tester, and attendance tracker.
5. **Online Forms Assistance (`/guides/online-forms`)**: Dedicated focus page with interactive photo compression simulator (<50KB), Aadhaar NPCI DBT seeding checklist, and fee payment rules.
6. **Digital Library Corner (`/library`)**: Discover verified educational resources: National Digital Library of India (NDLI), SWAYAM, NPTEL, DELNET, Open Textbook Library, DOAJ, and Shodhganga with bookmarking and safe external redirect modals.
7. **Productivity Tools (`/productivity`)**: Google Docs, Sheets, Slides, and an interactive **Professor Email Composer Demo** (Sick leave, assignment query, LOR request) with etiquette breakdowns.
8. **Coding Starter (`/coding`)**: Zero-laptop guide for phone coding via Programiz, Replit, and Google Colab, interactive Python/C browser sandbox runner, and common syntax error troubleshooter.
9. **Digital Safety Center (`/safety`)**: Spot-the-scam comparison (phishing vs authentic notices), fictional password strength tester, 6-point cyber hygiene score, and National Cyber Helpline 1930 emergency protocol.
10. **Quiz Center (`/quizzes`)**: 6 core categories (31 questions total) with single-question flow, progress bar, instant score calculations, detailed explanations, and badge rewards.
11. **Student Dashboard (`/dashboard`)**: Welcome greeting, curriculum completion gauge, recommended next step, active help requests, and quiz scores.
12. **Learning Progress & Analytics (`/analytics`)**: Recharts data visualizations showing pre vs post-training skills growth (+55% average improvement), quiz performance over time, and domain activity.
13. **Help Desk (`/help-desk`)**: Student submission form with client validation, ticket generation (`DS-REQ-XXXX`), 24hr expectation indicator, and real-time student ticket tracking.
14. **Workshops & Announcements (`/workshops`)**: Campus digital literacy bootcamps, session date/time/venue, free seat registration modal, and past highlights.
15. **About Digital Saathi (`/about`)**: DLASC cell mission, team overview, 6-stage methodology, and target student profiles.
16. **Contact & Feedback (`/contact`)**: 5-star rating feedback form, physical help desk room location, email, and privacy notice.
17. **Login (`/login`)**: Secure sign-in with one-click **Demo Student** and **Demo Volunteer** evaluation buttons.
18. **Registration (`/register`)**: Student registration capturing roll number, course, year, and preferred language.
19. **Volunteer Dashboard (`/volunteer`)**: Role-protected mentor workspace to review student tickets, filter by topic/status, assign volunteers, and log resolution notes.
20. **Skills Assessment (`/assessment`)**: Pre-training baseline and post-training impact survey tool.
21. **NotFound (404) (`*`)**: Accessible fallback page.

---

## 🚀 Quick Start & Installation

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### 1. Clone & Install Dependencies
```bash
# Clone the repository
git clone https://github.com/your-username/digital-saathi.git
cd digital-saathi

# Install root, client, and server dependencies in one command
npm run install:all
```

### 2. Environment Configuration
The backend comes with pre-configured defaults in `server/.env`:
```env
PORT=5000
JWT_SECRET=digital_saathi_super_secret_jwt_key_2026
NODE_ENV=development
DB_TYPE=sqlite
```

### 3. Launch Development Servers
Run both backend and frontend concurrently:
```bash
npm run dev
```

- **Frontend Client**: `http://localhost:5173`
- **Backend REST API**: `http://localhost:5000`
- **API Health Check**: `http://localhost:5000/api/health`

### 4. One-Click Demo Credentials
When testing authentication on `http://localhost:5173/login`:
- **Student Demo**: Click *"Demo Student (Amanpreet, BCA 1st Year)"*
- **Volunteer Mentor Demo**: Click *"Demo Volunteer Lead (Dr. Rahul Sharma)"*

---

## 🗄️ Relational Database Design (MySQL Schema)

The complete SQL migration script is located at `server/database/schema.sql`.

```sql
-- Main Relational Tables:
1. users (user_id, name, roll_no, course, year, language, email, password_hash, role, created_at)
2. modules (module_id, slug, title, category, difficulty, read_time, language, content_link)
3. progress (progress_id, user_id, module_id, status, completion_date)
4. quiz_results (result_id, user_id, category_id, score, total_questions, percentage, completed_at)
5. help_requests (req_id, user_id, student_name, roll_no, course, topic, subject, message, status, assigned_to, response_note)
6. feedback (feedback_id, user_id, student_name, rating, comment, category, created_at)
7. workshops (workshop_id, title, category, date_str, time_str, venue, mode, seats_available, total_seats)
8. workshop_registrations (reg_id, workshop_id, user_id, registered_at)
```

---

## 📡 REST API Documentation

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register new student account | Public |
| `POST` | `/api/auth/login` | Authenticate with email/password | Public |
| `GET` | `/api/auth/me` | Fetch active user profile | Bearer Token |
| `PUT` | `/api/users/profile` | Update profile information | Bearer Token |
| `POST` | `/api/progress/guide` | Mark module completion | Public / Student |
| `POST` | `/api/quizzes/result` | Save quiz attempt score | Public / Student |
| `GET` | `/api/analytics/overview` | Fetch aggregate metric totals | Public |
| `GET` | `/api/help-requests` | List student help requests | Public / Volunteer |
| `POST` | `/api/help-requests` | Submit a new help desk query | Public / Student |
| `PUT` | `/api/help-requests/:id/status` | Update ticket status and resolution note | Volunteer |
| `POST` | `/api/feedback` | Submit student platform rating | Public |
| `GET` | `/api/health` | Service health status | Public |

---

## 🛡️ Cyber Security & Privacy Principles

1. **Passwords**: Never stored in plaintext; hashed with `bcryptjs` (salt rounds: 10).
2. **Student Privacy**: No personal financial numbers, real OTPs, or passwords are ever requested.
3. **Data Minimization**: Only collects necessary academic fields (Name, Roll Number, Course).
4. **Helpline Integration**: Instant prominent dialers for **National Cyber Crime Helpline (1930)** and verified links to `cybercrime.gov.in`.

---

## 🤝 Community Service Acknowledgements

Developed under the auspices of the **Digital Literacy & Academic Support Cell (DLASC)** as a student-led social responsibility initiative. Dedicated to the digital dignity and academic success of every student.
