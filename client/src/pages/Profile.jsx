import React, { useState } from 'react';
import {
  User, Mail, BookOpen, Award, ShieldCheck, Check,
  Sparkles, Globe, LogOut, CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { useLanguage } from '../context/LanguageContext';

export const Profile = () => {
  const { user, updateProfile, logout } = useAuth();
  const { completedGuides, quizScores } = useProgress();
  const { lang, setLanguage, languages } = useLanguage();

  const [name, setName] = useState(user?.name || 'Amanpreet Singh');
  const [course, setCourse] = useState(user?.course || 'BCA (Bachelor of Computer Applications)');
  const [year, setYear] = useState(user?.year || '1st Year');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, course, year });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      {/* Top Profile Header Card */}
      <div className="p-6 sm:p-8 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-brand-600 via-brand-700 to-accent-cyan flex items-center justify-center text-white text-3xl font-extrabold shadow-lg">
          {name.charAt(0)}
        </div>

        <div className="space-y-1 text-center sm:text-left flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
              {name}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
              {user?.role === 'volunteer' ? 'DLASC Volunteer Mentor' : 'Verified Student'}
            </span>
          </div>

          <div className="text-xs text-slate-500 space-x-2">
            <span>Roll: <strong>{user?.roll_no || '2026/BCA/042'}</strong></span>
            <span>•</span>
            <span>{course}</span>
          </div>

          <div className="text-xs text-slate-400">
            {user?.email || 'amanpreet.bca@collegemail.edu.in'}
          </div>
        </div>

        <button
          onClick={logout}
          className="btn-secondary text-xs py-2 px-4 text-rose-600 dark:text-rose-400 hover:bg-rose-50 border-rose-200 shrink-0"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: EDIT PROFILE DETAILS */}
        <div className="md:col-span-7 p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
          <h2 className="font-heading font-bold text-base text-slate-900 dark:text-white">
            Edit Academic Profile
          </h2>

          {savedSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Profile details updated successfully!</span>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 dark:text-slate-300">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700 dark:text-slate-300">
                Course & Degree
              </label>
              <input
                type="text"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700 dark:text-slate-300">
                Academic Year
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>

            {/* Language Preference */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-brand-600" />
                <span>Preferred Learning Language</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {languages.map((l) => (
                  <button
                    type="button"
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                      lang === l.code
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <div>{l.native}</div>
                    <div className="text-[10px] text-slate-400 font-normal">{l.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary w-full text-xs py-2.5 mt-2"
            >
              Save Profile Changes
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: ACHIEVEMENTS & BADGES */}
        <div className="md:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Earned Academic Badges</span>
            </h3>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/40">
                <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-sm shrink-0">
                  🏆
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100">LMS Pro</div>
                  <div className="text-[10px] text-slate-500">Mastered Moodle login & assignment upload</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-800/40">
                <div className="w-9 h-9 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold text-sm shrink-0">
                  🛡️
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Cyber Defender</div>
                  <div className="text-[10px] text-slate-500">Passed anti-phishing & OTP fraud quiz</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-800/40">
                <div className="w-9 h-9 rounded-xl bg-cyan-500 text-white flex items-center justify-center font-bold text-sm shrink-0">
                  ⚡
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Office Wizard</div>
                  <div className="text-[10px] text-slate-500">Completed email etiquette & spreadsheet guide</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
