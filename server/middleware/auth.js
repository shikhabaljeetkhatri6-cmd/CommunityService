import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'digital_saathi_super_secret_jwt_key_2026';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access denied: No token provided' });
  }

  // Handle demo token
  if (token.startsWith('token_demo_') || token.startsWith('demo_token_')) {
    if (token.includes('volunteer')) {
      req.user = { id: 'usr_vol_02', role: 'volunteer', email: 'rahul.volunteer@dlasc-saathi.edu.in' };
    } else {
      req.user = { id: 'usr_student_01', role: 'student', email: 'amanpreet.bca@collegemail.edu.in' };
    }
    return next();
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ success: false, message: 'Invalid or expired token' });
    }
    req.user = decoded;
    next();
  });
};

export const requireVolunteer = (req, res, next) => {
  if (!req.user || (req.user.role !== 'volunteer' && req.user.role !== 'admin')) {
    return res.status(403).json({ success: false, message: 'Volunteer or Admin access required' });
  }
  next();
};
