import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Lock, Mail, ArrowRight, ShieldCheck, User,
  AlertCircle, Eye, EyeOff, Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Login = () => {
  const { login, loginAsDemoStudent, loginAsDemoVolunteer, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg("Please enter both email and password.");
      return;
    }

    const res = await login(email, password);
    if (res.success) {
      navigate('/dashboard');
    } else {
      setErrorMsg(res.error || "Login failed. Check your credentials.");
    }
  };

  const handleDemoStudent = () => {
    loginAsDemoStudent();
    navigate('/dashboard');
  };

  const handleDemoVolunteer = () => {
    loginAsDemoVolunteer();
    navigate('/volunteer');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-6">
      
      {/* Brand Icon & Heading */}
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-accent-cyan p-0.5 mx-auto shadow-md">
          <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[14px] flex items-center justify-center">
            <Lock className="w-6 h-6 text-brand-600 dark:text-brand-400" />
          </div>
        </div>

        <h1 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
          Sign In to Digital Saathi
        </h1>
        <p className="text-xs text-slate-500">
          Access your personalized guides, quiz history, and help desk tickets.
        </p>
      </div>

      {/* Main Login Card */}
      <div className="p-6 sm:p-8 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
        
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 dark:text-slate-300">
              College Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.name@collegemail.edu.in"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="font-semibold text-slate-700 dark:text-slate-300">
                Password
              </label>
              <span className="text-[11px] text-brand-600 hover:underline cursor-pointer" onClick={() => alert("For this demonstration, use the Instant Demo buttons below or enter your registered password.")}>
                Forgot password?
              </span>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs focus:ring-2 focus:ring-brand-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full text-xs py-3 mt-1 shadow-md shadow-brand-500/25"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
          </div>
          <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-wider">
            <span className="bg-white dark:bg-slate-900 px-2 text-slate-400">
              One-Click Instant Evaluation Logins
            </span>
          </div>
        </div>

        {/* Quick Demo Logins */}
        <div className="space-y-2">
          <button
            onClick={handleDemoStudent}
            type="button"
            className="w-full p-2.5 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/60 dark:bg-blue-950/40 hover:bg-blue-100 text-xs font-semibold text-blue-900 dark:text-blue-200 flex items-center justify-between transition-colors"
          >
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-brand-600" />
              <span>Demo Student (Amanpreet, BCA 1st Year)</span>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-brand-600" />
          </button>

          <button
            onClick={handleDemoVolunteer}
            type="button"
            className="w-full p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/40 hover:bg-emerald-100 text-xs font-semibold text-emerald-900 dark:text-emerald-200 flex items-center justify-between transition-colors"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Demo Volunteer Lead (Dr. Rahul Sharma)</span>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
          </button>
        </div>

        <div className="pt-2 text-center text-xs text-slate-500">
          Don't have a profile yet?{' '}
          <Link to="/register" className="font-bold text-brand-600 hover:underline">
            Register for Free
          </Link>
        </div>
      </div>

    </div>
  );
};
