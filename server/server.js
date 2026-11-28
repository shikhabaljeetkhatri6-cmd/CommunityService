import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'path';
import { fileURLToPath } from 'url';
import { dbStore } from './config/db.js';
import { authenticateToken, requireVolunteer } from './middleware/auth.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;
const JWT_SECRET = process.env.JWT_SECRET || 'digital_saathi_super_secret_jwt_key_2026';

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'Digital Saathi REST API',
    initiative: 'Digital Literacy & Academic Support Cell (DLASC)',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// ==========================================
// 1. AUTHENTICATION & USERS
// ==========================================

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, roll_no, course, year, language, email, password } = req.body;

    if (!name || !roll_no || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const data = dbStore.read();
    const existing = data.users.find(u => u.email.toLowerCase() === email.toLowerCase() || u.roll_no === roll_no);
    if (existing) {
      return res.status(409).json({ success: false, message: 'User with this email or roll number already registered' });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const newUser = {
      user_id: 'usr_' + Date.now(),
      name,
      roll_no,
      course: course || '1st Year General',
      year: year || '1st Year',
      language: language || 'en',
      email: email.toLowerCase(),
      password_hash,
      role: 'student',
      created_at: new Date().toISOString()
    };

    data.users.push(newUser);
    dbStore.write(data);

    const token = jwt.sign(
      { id: newUser.user_id, email: newUser.email, role: newUser.role, name: newUser.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { password_hash: _, ...safeUser } = newUser;
    res.status(201).json({ success: true, user: safeUser, token });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error during registration', error: err.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const data = dbStore.read();
    const user = data.users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials or user not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.user_id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { password_hash: _, ...safeUser } = user;
    res.json({ success: true, user: safeUser, token });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error during login', error: err.message });
  }
});

// Get Current User Profile
app.get('/api/auth/me', authenticateToken, (req, res) => {
  const data = dbStore.read();
  const user = data.users.find(u => u.user_id === req.user.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  const { password_hash: _, ...safeUser } = user;
  res.json({ success: true, user: safeUser });
});

// Update Profile
app.put('/api/users/profile', authenticateToken, (req, res) => {
  const { name, course, year, language } = req.body;
  const data = dbStore.read();
  const index = data.users.findIndex(u => u.user_id === req.user.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  data.users[index] = {
    ...data.users[index],
    name: name || data.users[index].name,
    course: course || data.users[index].course,
    year: year || data.users[index].year,
    language: language || data.users[index].language,
  };

  dbStore.write(data);
  const { password_hash: _, ...safeUser } = data.users[index];
  res.json({ success: true, user: safeUser });
});

// ==========================================
// 2. PROGRESS TRACKING & ANALYTICS
// ==========================================

// Mark guide completion
app.post('/api/progress/guide', (req, res) => {
  const { guideId, completed } = req.body;
  const userId = req.headers.authorization ? 'usr_student_01' : 'guest';
  const data = dbStore.read();

  if (completed) {
    const existing = data.progress.find(p => p.module_id === guideId && p.user_id === userId);
    if (!existing) {
      data.progress.push({
        progress_id: 'prog_' + Date.now(),
        user_id: userId,
        module_id: guideId,
        status: 'completed',
        completion_date: new Date().toISOString()
      });
    }
  } else {
    data.progress = data.progress.filter(p => !(p.module_id === guideId && p.user_id === userId));
  }

  dbStore.write(data);
  res.json({ success: true, count: data.progress.filter(p => p.user_id === userId).length });
});

// Save quiz attempt
app.post('/api/quizzes/result', (req, res) => {
  const { categoryId, score, total, percentage } = req.body;
  const userId = req.headers.authorization ? 'usr_student_01' : 'guest';
  const data = dbStore.read();

  const newResult = {
    result_id: 'res_' + Date.now(),
    user_id: userId,
    category_id: categoryId,
    score,
    total_questions: total,
    percentage: percentage || Math.round((score / total) * 100),
    completed_at: new Date().toISOString()
  };

  data.quiz_results.push(newResult);
  dbStore.write(data);
  res.status(201).json({ success: true, result: newResult });
});

// Analytics Overview
app.get('/api/analytics/overview', (req, res) => {
  const data = dbStore.read();
  const totalGuidesCompleted = data.progress.length;
  const totalHelpRequests = data.help_requests.length;
  const resolvedHelpRequests = data.help_requests.filter(h => h.status === 'Resolved').length;
  const totalQuizzesTaken = data.quiz_results.length;
  
  const avgQuizScore = totalQuizzesTaken > 0
    ? Math.round(data.quiz_results.reduce((acc, q) => acc + q.percentage, 0) / totalQuizzesTaken)
    : 85;

  res.json({
    success: true,
    data: {
      totalGuidesCompleted,
      totalHelpRequests,
      resolvedHelpRequests,
      pendingHelpRequests: totalHelpRequests - resolvedHelpRequests,
      totalQuizzesTaken,
      avgQuizScore,
      targetStudents: 100,
      activeVolunteers: 12,
      languagesActive: 3,
    }
  });
});

// ==========================================
// 3. HELP DESK & VOLUNTEER TICKETS
// ==========================================

// Get all help requests (filter by user or view all for volunteer)
app.get('/api/help-requests', (req, res) => {
  const data = dbStore.read();
  res.json({ success: true, requests: data.help_requests });
});

// Submit a new ticket
app.post('/api/help-requests', (req, res) => {
  const { topic, subject, message, studentName, rollNo, course, id } = req.body;
  if (!topic || !message) {
    return res.status(400).json({ success: false, message: 'Topic and message are required' });
  }

  const reqId = id || `DS-REQ-${Math.floor(1000 + Math.random() * 9000)}`;
  const newTicket = {
    req_id: reqId,
    id: reqId,
    user_id: 'usr_student_01',
    student_name: studentName || 'Student',
    roll_no: rollNo || '2026/BCA/042',
    course: course || '1st Year',
    topic,
    subject: subject || topic + ' Help Query',
    message,
    status: 'Pending',
    assigned_to: 'DLASC Volunteer Queue',
    response_note: null,
    created_at: new Date().toISOString()
  };

  const data = dbStore.read();
  data.help_requests.unshift(newTicket);
  dbStore.write(data);

  res.status(201).json({ success: true, ticket: newTicket, requestId: reqId });
});

// Volunteer update ticket status
app.put('/api/help-requests/:id/status', (req, res) => {
  const { id } = req.params;
  const { status, responseNote, assignedVolunteer } = req.body;

  const data = dbStore.read();
  const ticket = data.help_requests.find(h => h.req_id === id || h.id === id);

  if (!ticket) {
    return res.status(404).json({ success: false, message: 'Ticket not found' });
  }

  ticket.status = status || ticket.status;
  if (responseNote) ticket.response_note = responseNote;
  if (assignedVolunteer) ticket.assigned_to = assignedVolunteer;
  ticket.updated_at = new Date().toISOString();

  dbStore.write(data);
  res.json({ success: true, ticket });
});

// ==========================================
// 4. FEEDBACK & WORKSHOP REGISTRATIONS
// ==========================================

// Submit student feedback
app.post('/api/feedback', (req, res) => {
  const { rating, comment, studentName } = req.body;
  const data = dbStore.read();

  const newFeedback = {
    feedback_id: 'fb_' + Date.now(),
    student_name: studentName || 'Student',
    rating: Number(rating) || 5,
    comment,
    created_at: new Date().toISOString()
  };

  data.feedback.push(newFeedback);
  dbStore.write(data);
  res.status(201).json({ success: true, feedback: newFeedback });
});

// Centralized Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled API Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error occurred',
    error: process.env.NODE_ENV === 'production' ? 'An unexpected error occurred' : err.message
  });
});

// Start Express Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` Digital Saathi API Server is running on port ${PORT}`);
  console.log(` Initiative: DLASC Community Service Project`);
  console.log(` Health check: http://localhost:${PORT}/api/health`);
  console.log(`=======================================================`);
});
