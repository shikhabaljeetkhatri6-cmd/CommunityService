import React from 'react';
import { Link } from 'react-router-dom';
import {
  User, BookOpen, Award, Bookmark, HelpCircle, CheckCircle2,
  Clock, ArrowRight, Sparkles, TrendingUp, Calendar, AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { guidesData } from '../data/guidesData';
import { libraryResources } from '../data/libraryData';

export const StudentDashboard = () => {
  const { user } = useAuth();
  const {
    completedGuides,
    quizScores,
    bookmarks,
    helpRequests,
    registeredWorkshops
  } = useProgress();

  const totalGuides = guidesData.length;
  const completedCount = completedGuides.length;
  const progressPercent = Math.round((completedCount / totalGuides) * 100);

  // Recommended next guide: First guide not yet completed
  const nextGuide = guidesData.find(g => !completedGuides.includes(g.id)) || guidesData[0];

  // Bookmarked resources
  const bookmarkedItems = libraryResources.filter(r => bookmarks.includes(r.id));

  // Average quiz score
  const avgQuizScore = quizScores.length > 0
    ? Math.round(quizScores.reduce((acc, q) => acc + q.percentage, 0) / quizScores.length)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-brand-900 via-brand-800 to-indigo-900 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        
        <div className="space-y-3 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white uppercase tracking-wider">
              Student Dashboard
            </span>
            <span className="text-xs text-cyan-300 font-semibold">
              {user?.course || 'BCA 1st Year'} • Roll: {user?.roll_no || '2026/BCA/042'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
            Namaste, {user?.name || 'Amanpreet Singh'}!
          </h1>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            You have completed <strong>{completedCount} of {totalGuides}</strong> foundational digital guides. Your peer volunteer is on standby to assist with any college portal queries.
          </p>
        </div>

        {/* Progress Circular Gauge */}
        <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center space-y-1 shrink-0">
          <div className="text-3xl font-heading font-extrabold text-cyan-300">
            {progressPercent}%
          </div>
          <div className="text-xs font-semibold text-white">Curriculum Progress</div>
          <div className="text-[10px] text-blue-200">{completedCount} Completed Guides</div>
        </div>
      </div>

      {/* TARGET / DEMO NOTIFICATION BADGE */}
      <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 flex items-center justify-between text-xs text-amber-900 dark:text-amber-300">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Academic Project Notice:</strong> All metrics represent personal student targets and local simulated benchmarks under the DLASC community cell.
          </span>
        </div>
        <Link to="/analytics" className="font-bold underline hover:text-amber-700 shrink-0 hidden sm:inline">
          View Detailed Analytics →
        </Link>
      </div>

      {/* STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Completed Guides</span>
            <BookOpen className="w-4 h-4 text-brand-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{completedCount} / {totalGuides}</div>
          <div className="text-[10px] text-emerald-600 font-semibold">Active learner</div>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Average Quiz Score</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{avgQuizScore}%</div>
          <div className="text-[10px] text-amber-600 font-semibold">{quizScores.length} Quizzes Taken</div>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Saved Resources</span>
            <Bookmark className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{bookmarks.length}</div>
          <div className="text-[10px] text-indigo-600 font-semibold">Library Vault</div>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium">Help Desk Tickets</span>
            <HelpCircle className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{helpRequests.length}</div>
          <div className="text-[10px] text-teal-600 font-semibold">
            {helpRequests.filter(h => h.status === 'Resolved').length} Resolved
          </div>
        </div>
      </div>

      {/* RECOMMENDED NEXT LESSON CARD */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-navy-900 dark:to-slate-900 border border-brand-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1.5 text-center sm:text-left">
          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            Recommended Next Step For You
          </span>
          <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
            {nextGuide.translations.en.title}
          </h3>
          <p className="text-xs text-slate-500 max-w-xl">
            {nextGuide.translations.en.summary}
          </p>
        </div>

        <Link
          to={`/guides/${nextGuide.slug}`}
          className="btn-primary text-xs py-2.5 px-5 shrink-0"
        >
          <span>Continue Guide</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* TWO COLUMN GRID: HELP TICKETS & RECENT QUIZ SCORES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Help Desk Tickets Status */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-brand-600" />
              <span>My Help Desk Queries</span>
            </h3>
            <Link to="/help-desk" className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline">
              New Ticket +
            </Link>
          </div>

          <div className="space-y-3">
            {helpRequests.slice(0, 3).map((req) => (
              <div key={req.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-slate-500">{req.id}</span>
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

                <div className="font-bold text-slate-800 dark:text-slate-100">{req.subject}</div>

                {req.responseNote && (
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
                    <strong>Volunteer Note:</strong> {req.responseNote}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quiz Scores & Badges */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Completed Quiz Assessments</span>
            </h3>
            <Link to="/quizzes" className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline">
              Take Quiz →
            </Link>
          </div>

          <div className="space-y-3">
            {quizScores.map((score, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-100 capitalize">
                    {score.categoryId.replace('-', ' ')}
                  </div>
                  <div className="text-[11px] text-slate-400">Score: {score.score} / {score.total}</div>
                </div>

                <div className="text-right">
                  <div className="font-mono font-bold text-sm text-emerald-600 dark:text-emerald-400">
                    {score.percentage}%
                  </div>
                  <span className="text-[10px] text-slate-400">Passed ✓</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
