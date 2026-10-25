import React, { useState } from 'react';
import {
  ShieldCheck, UserCheck, CheckCircle2, Clock, AlertCircle,
  Filter, MessageSquare, Send, Check, Search, Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';

export const VolunteerDashboard = () => {
  const { user, isVolunteer, loginAsDemoVolunteer } = useAuth();
  const { helpRequests, updateTicketStatus } = useProgress();

  const [statusFilter, setStatusFilter] = useState('all');
  const [topicFilter, setTopicFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected ticket for editing resolution note
  const [editingTicketId, setEditingTicketId] = useState(null);
  const [resolutionText, setResolutionText] = useState('');
  const [assignedVolunteer, setAssignedVolunteer] = useState('Rahul Sharma (Mentor)');

  const filteredTickets = helpRequests.filter((t) => {
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const matchesTopic = topicFilter === 'all' || t.topic === topicFilter;
    const ticketId = String(t.id || t.req_id || '').toLowerCase();
    const studentName = String(t.studentName || t.student_name || '').toLowerCase();
    const subject = String(t.subject || '').toLowerCase();
    const rollNo = String(t.rollNo || t.roll_no || '').toLowerCase();
    const q = searchQuery.trim().toLowerCase();

    const matchesSearch =
      q === '' ||
      ticketId.includes(q) ||
      studentName.includes(q) ||
      subject.includes(q) ||
      rollNo.includes(q);

    return matchesStatus && matchesTopic && matchesSearch;
  });

  const totalCount = helpRequests.length;
  const pendingCount = helpRequests.filter(h => h.status === 'Pending').length;
  const inProgressCount = helpRequests.filter(h => h.status === 'In Progress').length;
  const resolvedCount = helpRequests.filter(h => h.status === 'Resolved').length;

  const handleSaveResolution = (ticketId) => {
    updateTicketStatus(ticketId, 'Resolved', resolutionText, assignedVolunteer);
    setEditingTicketId(null);
    setResolutionText('');
    confetti({ particleCount: 30, spread: 50 });
  };

  // If user is not logged in as a volunteer, show polite permission card with one-click demo login
  if (!isVolunteer) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto shadow-inner">
          <Lock className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
            Volunteer Authorization Required
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            The Volunteer Dashboard is restricted to designated DLASC student volunteers and mentors to protect student academic queries and personal roll numbers.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 max-w-md mx-auto">
          For evaluation and project demonstration, you can log in instantly with the DLASC Volunteer Demo Profile.
        </div>

        <button
          onClick={loginAsDemoVolunteer}
          className="btn-primary text-xs py-3 px-6 shadow-md shadow-brand-500/25"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Log In as Demo Volunteer (Dr. Rahul Sharma)</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Authorized Volunteer Cell</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
            Volunteer Support Queue & Workload Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Logged in as <strong>{user?.name}</strong> • DLASC Student Mentorship Cell
          </p>
        </div>

        <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
          Target Response SLA: &lt;24 Hours
        </span>
      </div>

      {/* WORKLOAD METRICS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-xs text-slate-500">Total Student Requests</span>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{totalCount}</div>
          <span className="text-[10px] text-slate-400">All semester queries</span>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-amber-200 dark:border-slate-800 space-y-1">
          <span className="text-xs text-amber-600 font-semibold">Pending Review</span>
          <div className="text-2xl font-bold text-amber-600">{pendingCount}</div>
          <span className="text-[10px] text-amber-500">Needs volunteer claim</span>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-blue-200 dark:border-slate-800 space-y-1">
          <span className="text-xs text-blue-600 font-semibold">In Progress</span>
          <div className="text-2xl font-bold text-blue-600">{inProgressCount}</div>
          <span className="text-[10px] text-blue-500">Under investigation</span>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-emerald-200 dark:border-slate-800 space-y-1">
          <span className="text-xs text-emerald-600 font-semibold">Resolved Successfully</span>
          <div className="text-2xl font-bold text-emerald-600">{resolvedCount}</div>
          <span className="text-[10px] text-emerald-500">Solution sent to student</span>
        </div>
      </div>

      {/* FILTER & SEARCH CONTROLS */}
      <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          
          <div className="sm:col-span-6 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Ticket ID, Student Name, Roll No, or Subject..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full py-2.5 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200"
            >
              <option value="all">All Statuses ({totalCount})</option>
              <option value="Pending">Pending ({pendingCount})</option>
              <option value="In Progress">In Progress ({inProgressCount})</option>
              <option value="Resolved">Resolved ({resolvedCount})</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="w-full py-2.5 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200"
            >
              <option value="all">All Topics</option>
              <option value="LMS">Portal & LMS</option>
              <option value="Forms">Online Forms</option>
              <option value="Library">Digital Library</option>
              <option value="Coding">Coding</option>
              <option value="Digital Safety">Digital Safety</option>
            </select>
          </div>
        </div>
      </div>

      {/* TICKETS LIST */}
      <div className="space-y-4">
        {filteredTickets.map((t) => (
          <div
            key={t.id}
            className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-sm text-brand-600 dark:text-brand-400">
                  {t.id || t.req_id}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {t.topic}
                </span>
                <span className="text-[11px] text-slate-400">
                  Submitted {new Date(t.createdAt || t.created_at || Date.now()).toLocaleDateString()}
                </span>
              </div>

              {/* Status Selector */}
              <div className="flex items-center gap-2">
                <span className="text-slate-400 text-[11px]">Update Status:</span>
                <select
                  value={t.status}
                  onChange={(e) => updateTicketStatus(t.id || t.req_id, e.target.value)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold border ${
                    t.status === 'Resolved'
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : t.status === 'In Progress'
                      ? 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/60 dark:text-blue-300'
                  }`}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            </div>

            {/* Student Info and Query Details */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-500 dark:text-slate-400 text-[11px]">
                <span>Student: <strong className="text-slate-800 dark:text-slate-200">{t.studentName || t.student_name || 'Student'}</strong></span>
                <span>•</span>
                <span>Roll No: <strong className="text-slate-800 dark:text-slate-200">{t.rollNo || t.roll_no || 'Pending'}</strong></span>
                <span>•</span>
                <span>Course: <strong className="text-slate-800 dark:text-slate-200">{t.course || '1st Year'}</strong></span>
              </div>

              <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {t.subject}
              </h3>

              <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                {t.message}
              </p>
            </div>

            {/* Existing Resolution Note */}
            {t.responseNote && (
              <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 space-y-1">
                <div className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Resolution Note by {t.assignedTo || 'Volunteer'}:</span>
                </div>
                <p className="text-slate-700 dark:text-slate-200 leading-relaxed text-[11px]">
                  {t.responseNote}
                </p>
              </div>
            )}

            {/* Inline Resolution Editor Button / Drawer */}
            {editingTicketId === t.id ? (
              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 space-y-3 animate-fade-in">
                <div className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-brand-600" />
                  <span>Add Volunteer Response & Mark as Resolved</span>
                </div>

                <textarea
                  rows="3"
                  value={resolutionText}
                  onChange={(e) => setResolutionText(e.target.value)}
                  placeholder="Explain the step-by-step resolution or advice given to the student..."
                  className="w-full p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500"
                ></textarea>

                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    Signing as: <strong>{assignedVolunteer}</strong>
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingTicketId(null)}
                      className="btn-secondary text-xs py-1.5 px-3"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveResolution(t.id)}
                      disabled={!resolutionText.trim()}
                      className="btn-primary text-xs py-1.5 px-4 disabled:opacity-50"
                    >
                      Save & Mark Resolved
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex justify-end pt-1">
                <button
                  onClick={() => {
                    setEditingTicketId(t.id);
                    setResolutionText(t.responseNote || '');
                  }}
                  className="btn-secondary text-xs py-1.5 px-3 font-semibold text-brand-600 dark:text-brand-400"
                >
                  {t.responseNote ? 'Edit Resolution Note' : '+ Add Resolution Note'}
                </button>
              </div>
            )}
          </div>
        ))}

        {filteredTickets.length === 0 && (
          <div className="p-12 text-center rounded-3xl bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 space-y-2">
            <div className="text-3xl">🎉</div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">No matching tickets in queue</h3>
            <p className="text-xs text-slate-500">All student queries in this category have been attended to.</p>
          </div>
        )}
      </div>

    </div>
  );
};
