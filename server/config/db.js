import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_FILE = path.join(__dirname, '../database/data_store.json');

// Default initial database state with demo users, requests, workshops
const defaultData = {
  users: [
    {
      user_id: 'usr_student_01',
      name: 'Amanpreet Singh',
      roll_no: '2026/BCA/042',
      course: 'Bachelor of Computer Applications (BCA)',
      year: '1st Year',
      language: 'hi',
      email: 'amanpreet.bca@collegemail.edu.in',
      password_hash: bcrypt.hashSync('Saathi@2026', 10),
      role: 'student',
      created_at: '2026-08-15T10:00:00Z',
    },
    {
      user_id: 'usr_vol_02',
      name: 'Dr. Rahul Sharma (Mentor)',
      roll_no: 'DLASC/VOL/2026/09',
      course: 'DLASC Student Volunteer Lead',
      year: '3rd Year B.Tech CSE',
      language: 'en',
      email: 'rahul.volunteer@dlasc-saathi.edu.in',
      password_hash: bcrypt.hashSync('Saathi@2026', 10),
      role: 'volunteer',
      created_at: '2026-07-01T09:30:00Z',
    }
  ],
  progress: [
    { progress_id: 'p1', user_id: 'usr_student_01', module_id: 'g1', status: 'completed', completion_date: '2026-10-18T12:00:00Z' },
    { progress_id: 'p2', user_id: 'usr_student_01', module_id: 'g2', status: 'completed', completion_date: '2026-10-19T14:30:00Z' },
    { progress_id: 'p3', user_id: 'usr_student_01', module_id: 'g13', status: 'completed', completion_date: '2026-10-21T16:00:00Z' },
  ],
  quiz_results: [
    { result_id: 'qr1', user_id: 'usr_student_01', category_id: 'portal-lms', score: 5, total_questions: 5, percentage: 100, completed_at: '2026-10-18T12:30:00Z' },
    { result_id: 'qr2', user_id: 'usr_student_01', category_id: 'safety', score: 5, total_questions: 6, percentage: 83, completed_at: '2026-10-21T16:40:00Z' },
    { result_id: 'qr3', user_id: 'usr_student_01', category_id: 'productivity', score: 4, total_questions: 5, percentage: 80, completed_at: '2026-10-23T11:20:00Z' },
  ],
  help_requests: [
    {
      req_id: 'DS-REQ-1082',
      user_id: 'usr_student_01',
      student_name: 'Amanpreet Singh',
      roll_no: '2026/BCA/042',
      course: 'BCA 1st Year',
      topic: 'LMS',
      subject: 'Cannot see BCA-102 Discrete Maths on Dashboard',
      message: 'I registered for BCA Semester 1 last week. In my LMS course list, only Programming in C appears, but Discrete Mathematics is missing. My teacher says internal marks will be uploaded here.',
      status: 'In Progress',
      assigned_to: 'Rahul Sharma (Volunteer Lead)',
      response_note: 'Forwarded to College Computer Center for batch sync. Will update by tomorrow 11 AM.',
      created_at: '2026-10-22T14:30:00Z'
    },
    {
      req_id: 'DS-REQ-1054',
      user_id: 'usr_student_01',
      student_name: 'Amanpreet Singh',
      roll_no: '2026/BCA/042',
      course: 'BCA 1st Year',
      topic: 'Forms',
      subject: 'Exam Form Photo upload rejecting under 50KB',
      message: 'Whenever I upload my passport photo on the university exam portal, it displays Error: Dimensions invalid.',
      status: 'Resolved',
      assigned_to: 'Pooja Verma (Volunteer)',
      response_note: 'Assisted student via Digital Saathi help desk to resize image to 200x230px using free tool. Form submitted successfully!',
      created_at: '2026-10-18T10:15:00Z'
    }
  ],
  feedback: [
    {
      feedback_id: 'fb1',
      user_id: 'usr_student_01',
      student_name: 'Amanpreet Singh',
      rating: 5,
      comment: 'As a Hindi-medium student from a rural school, college portals were intimidating. The step-by-step screenshots and Hindi guides made me completely independent!',
      created_at: '2026-10-24T12:00:00Z'
    }
  ],
  registrations: []
};

// Ensure database directory and file exist
class DatabaseStore {
  constructor() {
    this.init();
  }

  init() {
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
    }
  }

  read() {
    try {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      console.error('Error reading JSON DB, restoring defaults:', err);
      return defaultData;
    }
  }

  write(data) {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
      return true;
    } catch (err) {
      console.error('Error writing to JSON DB:', err);
      return false;
    }
  }
}

export const dbStore = new DatabaseStore();
