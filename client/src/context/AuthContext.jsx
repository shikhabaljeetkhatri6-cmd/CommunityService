import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ds_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('ds_token') || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Set default axios authorization header if token exists
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('ds_token', token);
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('ds_token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('ds_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('ds_user');
    }
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      setUser(res.data.user);
      setToken(res.data.token);
      setLoading(false);
      return { success: true };
    } catch (err) {
      // Offline / fallback handling for seamless local development
      if (!err.response) {
        // If backend is not reached, handle gracefully with notification
        console.warn('Backend server not reachable directly, attempting offline demo auth');
        if (email.toLowerCase().includes('volunteer')) {
          return loginAsDemoVolunteer();
        } else {
          return loginAsDemoStudent();
        }
      }
      const msg = err.response?.data?.message || 'Invalid email or password';
      setError(msg);
      setLoading(false);
      return { success: false, error: msg };
    }
  };

  const register = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post('/api/auth/register', userData);
      setUser(res.data.user);
      setToken(res.data.token);
      setLoading(false);
      return { success: true };
    } catch (err) {
      if (!err.response) {
        // Fallback demo user creation
        const demoUser = {
          id: 'user_' + Date.now(),
          name: userData.name,
          roll_no: userData.roll_no,
          course: userData.course || 'BCA 1st Year',
          year: userData.year || '1st Year',
          email: userData.email,
          language: userData.language || 'en',
          role: 'student',
          created_at: new Date().toISOString(),
        };
        setUser(demoUser);
        setToken('demo_token_' + Date.now());
        setLoading(false);
        return { success: true, isDemo: true };
      }
      const msg = err.response?.data?.message || 'Registration failed';
      setError(msg);
      setLoading(false);
      return { success: false, error: msg };
    }
  };

  const loginAsDemoStudent = () => {
    const studentUser = {
      id: 'usr_student_01',
      name: 'Amanpreet Singh',
      roll_no: '2026/BCA/042',
      course: 'Bachelor of Computer Applications (BCA)',
      year: '1st Year',
      email: 'amanpreet.bca@collegemail.edu.in',
      language: 'hi',
      role: 'student',
      avatarColor: 'from-blue-500 to-cyan-500',
      created_at: '2026-08-15T10:00:00Z',
    };
    setUser(studentUser);
    setToken('token_demo_student_2026');
    setError(null);
    return { success: true, user: studentUser };
  };

  const loginAsDemoVolunteer = () => {
    const volunteerUser = {
      id: 'usr_vol_02',
      name: 'Dr. Rahul Sharma (Mentor)',
      roll_no: 'DLASC/VOL/2026/09',
      course: 'DLASC Student Volunteer Lead',
      year: '3rd Year B.Tech CSE',
      email: 'rahul.volunteer@dlasc-saathi.edu.in',
      language: 'en',
      role: 'volunteer',
      avatarColor: 'from-amber-500 to-orange-500',
      created_at: '2026-07-01T09:30:00Z',
    };
    setUser(volunteerUser);
    setToken('token_demo_volunteer_2026');
    setError(null);
    return { success: true, user: volunteerUser };
  };

  const updateProfile = async (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    try {
      await axios.put('/api/users/profile', updates);
    } catch (e) {
      // Local state is already updated
    }
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    delete axios.defaults.headers.common['Authorization'];
    localStorage.removeItem('ds_user');
    localStorage.removeItem('ds_token');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        error,
        isAuthenticated: !!user,
        isVolunteer: user?.role === 'volunteer' || user?.role === 'admin',
        login,
        register,
        logout,
        updateProfile,
        loginAsDemoStudent,
        loginAsDemoVolunteer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
