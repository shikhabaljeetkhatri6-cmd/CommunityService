import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, BookOpen, Filter, CheckCircle2, Clock,
  ArrowRight, Sparkles, Layers, FileCheck2, ShieldCheck, Terminal
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProgress } from '../context/ProgressContext';
import { guidesData } from '../data/guidesData';

export const Guides = () => {
  const { t, lang } = useLanguage();
  const { isGuideCompleted } = useProgress();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const categories = [
    { key: 'all', label: 'All Guides' },
    { key: 'portal-lms', label: 'Portal & LMS' },
    { key: 'online-forms', label: 'Online Forms' },
    { key: 'digital-library', label: 'Digital Library' },
    { key: 'productivity', label: 'Productivity Tools' },
    { key: 'coding', label: 'Coding Starter' },
    { key: 'safety', label: 'Digital Safety' },
  ];

  const filteredGuides = guidesData.filter((guide) => {
    const title = guide.translations[lang]?.title || guide.translations.en.title;
    const summary = guide.translations[lang]?.summary || guide.translations.en.summary;

    const matchesQuery =
      searchQuery.trim() === '' ||
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guide.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' || guide.categoryKey === selectedCategory;

    const matchesDifficulty =
      selectedDifficulty === 'all' || guide.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();

    return matchesQuery && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Page Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-brand-600 dark:text-brand-400">
          <BookOpen className="w-4 h-4" />
          <span>Interactive Knowledge Center</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          College Learning Guides Library
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Step-by-step, beginner-tested procedures in your language. Learn to navigate college portals, submit assignments, apply for scholarships, code without laptops, and stay cyber safe.
        </p>
      </div>

      {/* Featured Fast-Track Focus Guides Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          to="/guides/portal-lms"
          className="p-5 rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-900 text-white shadow-lg hover:shadow-xl transition-all flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-cyan-300">Deep-Dive Interactive Walkthrough</span>
            <h3 className="font-heading font-bold text-base text-white group-hover:text-cyan-200 transition-colors">
              Dedicated Portal & LMS Interactive Masterclass →
            </h3>
            <p className="text-xs text-blue-200">Interactive Moodle dashboard simulation & assignment submission verifier</p>
          </div>
          <div className="p-3 rounded-xl bg-white/10 group-hover:bg-white/20 transition-colors">
            <Layers className="w-6 h-6 text-cyan-300" />
          </div>
        </Link>

        <Link
          to="/guides/online-forms"
          className="p-5 rounded-2xl bg-gradient-to-r from-teal-900 to-emerald-900 text-white shadow-lg hover:shadow-xl transition-all flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-teal-300">Forms & Scholarships Clinic</span>
            <h3 className="font-heading font-bold text-base text-white group-hover:text-teal-200 transition-colors">
              Online Forms & Fee Payment Assistance Hub →
            </h3>
            <p className="text-xs text-teal-200">Aadhaar DBT seeding checks, exam registration & photo resizing helper</p>
          </div>
          <div className="p-3 rounded-xl bg-white/10 group-hover:bg-white/20 transition-colors">
            <FileCheck2 className="w-6 h-6 text-teal-300" />
          </div>
        </Link>
      </div>

      {/* Search and Filters Bar */}
      <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          
          {/* Search box */}
          <div className="md:col-span-8 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides by keyword, topic, or subject..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-brand-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Difficulty Dropdown */}
          <div className="md:col-span-4 flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full py-2.5 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-brand-500"
            >
              <option value="all">All Difficulties</option>
              <option value="beginner">Beginner Level</option>
              <option value="intermediate">Intermediate Level</option>
            </select>
          </div>
        </div>

        {/* Category Horizontal Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setSelectedCategory(c.key)}
              className={`px-3 py-1.5 rounded-xl text-xs transition-all ${
                selectedCategory === c.key
                  ? 'bg-brand-600 text-white font-bold shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuides.map((guide) => {
          const title = guide.translations[lang]?.title || guide.translations.en.title;
          const summary = guide.translations[lang]?.summary || guide.translations.en.summary;
          const isTranslated = !!guide.translations[lang];
          const completed = isGuideCompleted(guide.id);

          return (
            <div
              key={guide.id}
              onClick={() => navigate(`/guides/${guide.slug}`)}
              className="p-5 rounded-2xl glass-card-hover border border-slate-200 dark:border-slate-800 flex flex-col justify-between cursor-pointer group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full font-semibold text-[10px] bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
                    {guide.category}
                  </span>

                  <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-[11px]">
                    <Clock className="w-3 h-3" />
                    <span>{guide.readTime} min read</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-heading font-bold text-base text-slate-800 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-2">
                    {title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {summary}
                  </p>
                </div>

                {/* Difficulty & Language badge */}
                <div className="flex items-center gap-2 pt-1">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                    guide.difficulty === 'Beginner'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                  }`}>
                    {guide.difficulty}
                  </span>

                  {!isTranslated && lang !== 'en' && (
                    <span className="text-[10px] text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 px-1.5 py-0.5 rounded">
                      English version
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Card Actions */}
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                {completed ? (
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                  </span>
                ) : (
                  <span className="text-slate-400 text-[11px]">Not completed</span>
                )}

                <span className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-400 group-hover:translate-x-1 transition-transform">
                  Start Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {filteredGuides.length === 0 && (
        <div className="p-12 text-center rounded-3xl bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
          <div className="text-3xl">🔍</div>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">No guides found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try resetting your search query or choosing another category filter.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedDifficulty('all'); }}
            className="btn-secondary text-xs py-2 px-4 inline-flex"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
