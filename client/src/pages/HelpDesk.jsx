import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HelpCircle, Send, CheckCircle2, AlertCircle, Clock,
  Upload, FileText, X, ArrowRight, ShieldCheck, UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';

export const HelpDesk = () => {
  const { user } = useAuth();
  const { helpRequests, submitHelpRequest } = useProgress();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    rollNo: user?.roll_no || '',
    course: user?.course || 'BCA 1st Year',
    topic: 'LMS',
    subject: '',
    message: '',
    attachmentName: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicketId, setSubmittedTicketId] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleFakeFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB limit. Please choose a smaller file.");
        return;
      }
      setFormData(prev => ({
        ...prev,
        attachmentName: file.name
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.rollNo.trim() || !formData.message.trim()) {
      setErrorMessage("Please complete all required fields (Name, Roll Number, and Problem Description).");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await submitHelpRequest(formData);
      setIsSubmitting(false);
      setSubmittedTicketId(res.requestId);
      confetti({ particleCount: 40, spread: 60 });
      // Reset text body
      setFormData(prev => ({ ...prev, subject: '', message: '', attachmentName: '' }));
    } catch (err) {
      setIsSubmitting(false);
      setErrorMessage("Could not submit request. Please try again.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 text-xs font-bold">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Peer-to-Peer Academic Support</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          Digital Saathi Student Help Desk
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Stuck on an LMS login loop, fee receipt error, or scholarship certificate? Trained DLASC student volunteers provide personalized, friendly guidance in English, Hindi, and Punjabi.
        </p>
      </div>

      {/* SERVICE EXPECTATION NOTICE */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-brand-600 shrink-0" />
          <span>
            <strong>Service Expectation:</strong> A volunteer peer aims to respond within <strong>24 hours</strong>, subject to volunteer availability.
          </span>
        </div>
        <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
          ● 8 Active Campus Volunteers Today
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: TICKET SUBMISSION FORM */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
              Submit a Help Request
            </h2>
            <p className="text-xs text-slate-500">
              Fill in your details below. You will receive an instant unique Request ID to track status.
            </p>
          </div>

          {/* Success Notification Box */}
          {submittedTicketId && (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs space-y-2 animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Ticket Created Successfully!
                </span>
                <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-emerald-600 text-white">
                  {submittedTicketId}
                </span>
              </div>
              <p className="text-emerald-700 dark:text-emerald-400 text-[11px] leading-relaxed">
                Your request has been routed to the DLASC student volunteer queue. Check the status in your ticket history below.
              </p>
            </div>
          )}

          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Amanpreet Singh"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  College Roll Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="rollNo"
                  value={formData.rollNo}
                  onChange={handleChange}
                  placeholder="e.g. 2026/BCA/042"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Course & Year
                </label>
                <input
                  type="text"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  placeholder="e.g. BCA 1st Year, B.Sc, B.Tech"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Topic Domain <span className="text-rose-500">*</span>
                </label>
                <select
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 text-xs"
                >
                  <option value="LMS">Portal & LMS (Login / Notes / Assignment)</option>
                  <option value="Forms">Online Forms (Exam / Scholarship / Fees)</option>
                  <option value="Library">Digital Library (DELNET / SWAYAM / NPTEL)</option>
                  <option value="Coding">Coding Starter (VS Code / Python / C)</option>
                  <option value="Digital Safety">Digital Safety & Phishing Alert</option>
                  <option value="Other">Other Academic Digital Query</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700 dark:text-slate-300">
                Short Query Title
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Missing BCA-102 syllabus file on student dashboard"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700 dark:text-slate-300">
                Detailed Problem Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Explain the step where you are stuck, any error codes displayed on your screen, and what you have already tried..."
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 text-xs"
              ></textarea>
            </div>

            {/* Optional Screenshot Attachment */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>Attach Screenshot of Error (Optional)</span>
                <span className="text-[10px] text-slate-400">Max 5MB (PNG/JPG)</span>
              </label>
              <div className="flex items-center gap-2">
                <label className="cursor-pointer px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 text-xs flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Choose Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFakeFileUpload}
                    className="hidden"
                  />
                </label>
                {formData.attachmentName && (
                  <span className="text-xs text-brand-600 dark:text-brand-400 truncate max-w-xs flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    {formData.attachmentName}
                  </span>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full text-xs py-3 mt-2 shadow-md shadow-brand-500/25"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Submitting Request...' : 'Submit Help Request'}</span>
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: RECENT STUDENT TICKETS & STATUS */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                My Submitted Requests ({helpRequests.length})
              </h3>
              <span className="text-[10px] font-semibold text-slate-400">Real-time status</span>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {helpRequests.map((req, idx) => (
                <div
                  key={req.id || req.req_id || idx}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-brand-600 dark:text-brand-400">{req.id || req.req_id}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      req.status === 'Resolved'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : req.status === 'In Progress'
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                    }`}>
                      {req.status}
                    </span>
                  </div>

                  <div className="font-bold text-slate-800 dark:text-slate-100 leading-tight">
                    {req.subject}
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {req.message}
                  </p>

                  {(req.responseNote || req.response_note) ? (
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-[11px] space-y-1">
                      <div className="font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Assigned: {req.assignedTo || req.assigned_to || 'Volunteer Lead'}</span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">
                        {req.responseNote || req.response_note}
                      </p>
                    </div>
                  ) : (
                    <div className="text-[10px] text-slate-400 italic">
                      A volunteer will review and respond shortly.
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Volunteer Desk Callout */}
          <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Are you a senior student volunteer?</span>
            </div>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              Access the Volunteer Queue to claim pending tickets, update statuses, and log resolution notes.
            </p>
            <Link to="/volunteer" className="inline-flex items-center gap-1 font-bold text-brand-600 dark:text-brand-400 pt-1">
              Open Volunteer Dashboard →
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};
