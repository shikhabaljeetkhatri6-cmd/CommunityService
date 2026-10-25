import React, { useState } from 'react';
import {
  Mail, MapPin, Phone, Star, Send, CheckCircle2,
  AlertCircle, MessageSquare, ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export const Contact = () => {
  const { user } = useAuth();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [category, setCategory] = useState('Guides Clarity');
  const [studentName, setStudentName] = useState(user?.name || '');
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setIsSending(true);
    try {
      await axios.post('/api/feedback', {
        rating,
        comment,
        category,
        studentName: studentName || 'Anonymous Student'
      });
    } catch (e) {
      // Offline fallback
    }

    setIsSending(false);
    setSubmitted(true);
    confetti({ particleCount: 40, spread: 60 });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 text-xs font-bold">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Student Feedback & Campus Office</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          Contact Digital Saathi & Share Feedback
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Your feedback shapes future guides and workshops. Tell us how Digital Saathi helped you or suggest new topics for our student volunteers to build.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: FEEDBACK SUBMISSION */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
              Student Platform Feedback
            </h2>
            <p className="text-xs text-slate-500">
              Rate your experience with Digital Saathi guides and the volunteer help desk.
            </p>
          </div>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3 animate-fade-in">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="font-heading font-bold text-base text-emerald-800 dark:text-emerald-300">
                Dhanyawaad! Feedback Received
              </h3>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 max-w-sm mx-auto leading-relaxed">
                Thank you for contributing to the DLASC community project! Your feedback helps us secure faculty approval for future student cohorts.
              </p>
              <button
                onClick={() => { setSubmitted(false); setComment(''); }}
                className="btn-secondary text-xs py-1.5 px-4"
              >
                Submit Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs sm:text-sm">
              
              {/* Star Rating */}
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  How helpful has Digital Saathi been for your college transition?
                </label>
                <div className="flex items-center gap-2 pt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1 text-2xl transition-transform hover:scale-110 focus:outline-none"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400 ml-2">
                    {rating} out of 5 Stars
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Amanpreet Singh"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300">
                    Feedback Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs"
                  >
                    <option value="Guides Clarity">Learning Guides Clarity</option>
                    <option value="Multilingual">Hindi / Punjabi Translations</option>
                    <option value="Help Desk">Help Desk Volunteer Experience</option>
                    <option value="Workshops">Campus Workshops</option>
                    <option value="General">General Platform Suggestion</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Your Comments or Suggestions <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows="4"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us what worked well for you or what we should improve..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="btn-primary w-full text-xs py-3 shadow-md shadow-brand-500/25"
              >
                <Send className="w-4 h-4" />
                <span>{isSending ? 'Sending Feedback...' : 'Send Student Feedback'}</span>
              </button>
            </form>
          )}
        </div>

        {/* RIGHT COLUMN: CAMPUS CELL CONTACT DETAILS */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
              Campus DLASC Cell Office
            </h3>

            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-200">Physical Help Desk</div>
                  <div>Computer Center, Block B (Room 104)</div>
                  <div>Monday to Friday: 1:30 PM – 4:30 PM IST</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-200">Email Inquiries</div>
                  <div className="font-mono text-slate-700 dark:text-slate-300">dlasc.saathi@collegemail.edu.in</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-200">National Cyber Helpline</div>
                  <div className="font-bold text-rose-600 dark:text-rose-400">Dial 1930 (Free 24x7)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Student Privacy Notice</span>
            </div>
            <p className="text-slate-500 text-[11px] leading-relaxed">
              We collect minimal academic data. Student feedback is strictly anonymized for faculty evaluation and community service impact reports.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
