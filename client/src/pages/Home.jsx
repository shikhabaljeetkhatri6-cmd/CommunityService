import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, ArrowRight, BookOpen, Layers, Sparkles, ShieldCheck,
  Terminal, Award, HelpCircle, Users, CheckCircle2, ChevronRight,
  TrendingUp, Globe2, HeartHandshake, FileCheck2, Calendar
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProgress } from '../context/ProgressContext';
import { TechPreview } from '../components/TechPreview';
import { guidesData } from '../data/guidesData';
import { announcementsData, workshopsData } from '../data/workshopsData';

export const Home = () => {
  const { t, lang } = useLanguage();
  const { isGuideCompleted } = useProgress();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const popularSearches = [
    "Upload assignment",
    "LMS login",
    "NSP Scholarship",
    "DELNET library",
    "VS Code setup",
    "Phishing fraud"
  ];

  // Filter guides for smart search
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

    return matchesQuery && matchesCategory;
  });

  const categories = [
    { key: "portal-lms", label: "Portal & LMS", icon: Layers, path: "/guides/portal-lms", color: "from-blue-600 to-indigo-600", desc: "Moodle, syllabus downloads, attendance tracking and assignment submission." },
    { key: "online-forms", label: "Online Forms", icon: FileCheck2, path: "/guides/online-forms", color: "from-teal-600 to-emerald-600", desc: "Exam registration, photo resizing, NSP scholarships, and safe fee payments." },
    { key: "digital-library", label: "Digital Library", icon: BookOpen, path: "/library", color: "from-indigo-600 to-purple-600", desc: "DELNET, NPTEL, SWAYAM, free textbooks, and open access journals." },
    { key: "productivity", label: "Productivity", icon: Sparkles, path: "/productivity", color: "from-cyan-600 to-blue-600", desc: "Google Docs formatting, Sheets formulas, slides, and professional emails." },
    { key: "coding", label: "Coding Starter", icon: Terminal, path: "/coding", color: "from-amber-600 to-orange-600", desc: "Browser compilers, Python & C setup, VS Code, Git and GitHub basics." },
    { key: "safety", label: "Digital Safety", icon: ShieldCheck, path: "/safety", color: "from-rose-600 to-red-600", desc: "Phishing links, OTP scams, password security, and 1930 fraud helpline." },
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-14 lg:py-20 bg-gradient-to-b from-brand-50/70 via-white to-slate-50 dark:from-navy-900/60 dark:via-navy-950 dark:to-navy-950">
        
        {/* Ambient background glowing circles */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-r from-blue-400/10 via-cyan-400/15 to-indigo-400/10 blur-3xl -z-10 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100/80 dark:bg-brand-900/40 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-xs font-semibold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
                <span>{t('hero.tagline')}</span>
              </div>

              {/* Headline */}
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                {t('hero.headline')}
              </h1>

              {/* Supporting Text */}
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                {t('hero.subheadline')}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link to="/guides" className="btn-primary w-full sm:w-auto text-sm px-6 py-3">
                  <span>{t('hero.exploreBtn')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link to="/quizzes" className="btn-secondary w-full sm:w-auto text-sm px-6 py-3">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>{t('hero.quizBtn')}</span>
                </Link>

                <Link
                  to="/assessment"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline py-2"
                >
                  <span>Pre/Post Skills Test</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Key Trust Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 text-left">
                <div className="p-2.5 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 shadow-xs">
                  <div className="text-base font-bold text-brand-600 dark:text-brand-400">3 Languages</div>
                  <div className="text-[11px] text-slate-500">English, Hindi, Punjabi</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 shadow-xs">
                  <div className="text-base font-bold text-indigo-600 dark:text-indigo-400">6 Domains</div>
                  <div className="text-[11px] text-slate-500">Curriculum-aligned</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 shadow-xs">
                  <div className="text-base font-bold text-teal-600 dark:text-teal-400">1-on-1 Help</div>
                  <div className="text-[11px] text-slate-500">Volunteer Mentors</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 shadow-xs">
                  <div className="text-base font-bold text-emerald-600 dark:text-emerald-400">100% Free</div>
                  <div className="text-[11px] text-slate-500">Community service</div>
                </div>
              </div>
            </div>

            {/* Right Interactive Dashboard Preview */}
            <div className="lg:col-span-5">
              <TechPreview />
            </div>

          </div>
        </div>
      </section>

      {/* 2. SMART SEARCH & GUIDE EXPLORER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-3xl glass-card border border-brand-100 dark:border-slate-800 shadow-xl space-y-6">
          
          <div className="max-w-3xl space-y-2">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white">
              🔍 Smart Guide Finder
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Type your problem or choose a topic below to get clear, step-by-step instructions.
            </p>
          </div>

          {/* Search Input Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('hero.searchPlaceholder')}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-brand-500 shadow-inner transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md"
              >
                Clear
              </button>
            )}
          </div>

          {/* Popular Search Pills */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {t('hero.popularSearches')}
            </span>
            {popularSearches.map((term, idx) => (
              <button
                key={idx}
                onClick={() => setSearchQuery(term)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-slate-700 transition-colors"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              All Categories ({guidesData.length})
            </button>
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => setSelectedCategory(c.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === c.key
                    ? 'bg-brand-600 text-white shadow-xs font-semibold'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Search Results Display */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {filteredGuides.slice(0, 6).map((guide) => {
              const guideTitle = guide.translations[lang]?.title || guide.translations.en.title;
              const guideSummary = guide.translations[lang]?.summary || guide.translations.en.summary;
              const completed = isGuideCompleted(guide.id);

              return (
                <div
                  key={guide.id}
                  onClick={() => navigate(`/guides/${guide.slug}`)}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-0.5 rounded-full font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 text-[10px]">
                        {guide.category}
                      </span>
                      <span className="text-slate-400 text-[11px] font-medium">
                        {guide.readTime} min read
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-sm text-slate-800 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-2">
                      {guideTitle}
                    </h3>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {guideSummary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                    {completed ? (
                      <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                      </span>
                    ) : (
                      <span className="text-slate-400 text-[11px]">Not completed</span>
                    )}

                    <span className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-400 group-hover:translate-x-0.5 transition-transform">
                      Read Guide <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty Search State */}
          {filteredGuides.length === 0 && (
            <div className="p-8 text-center rounded-2xl bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
              <div className="text-3xl">🔍</div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                No matching guides found for "{searchQuery}"
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Need help with a specific college portal error? Submit a ticket on our student help desk and a volunteer will guide you.
              </p>
              <Link to="/help-desk" className="btn-primary text-xs py-2 px-4 inline-flex">
                Ask Help Desk Volunteer
              </Link>
            </div>
          )}

          {filteredGuides.length > 6 && (
            <div className="text-center pt-2">
              <Link to="/guides" className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline">
                View all {filteredGuides.length} matching guides <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 3. SIX CORE LEARNING DOMAINS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 dark:text-white">
            {t('quickAccess.title')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {t('quickAccess.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.key}
                to={c.path}
                className="group p-6 rounded-3xl glass-card-hover border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${c.color} flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-heading font-bold text-lg text-slate-800 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {c.label}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-brand-600 dark:text-brand-400">
                  <span>Explore Domain</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. HOW IT WORKS — 5-STEP PEDAGOGY */}
      <section className="bg-slate-100/70 dark:bg-navy-900/40 py-16 border-y border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="badge-pill bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
              DLASC Learning Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 dark:text-white">
              {t('howItWorks.title')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {t('howItWorks.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {[
              { num: "01", title: t('howItWorks.step1Title'), desc: t('howItWorks.step1Desc'), icon: "🧠" },
              { num: "02", title: t('howItWorks.step2Title'), desc: t('howItWorks.step2Desc'), icon: "📖" },
              { num: "03", title: t('howItWorks.step3Title'), desc: t('howItWorks.step3Desc'), icon: "💻" },
              { num: "04", title: t('howItWorks.step4Title'), desc: t('howItWorks.step4Desc'), icon: "🤝" },
              { num: "05", title: t('howItWorks.step5Title'), desc: t('howItWorks.step5Desc'), icon: "📈" },
            ].map((step, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3 relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{step.icon}</span>
                  <span className="text-xs font-mono font-bold text-brand-600 dark:text-brand-400">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-slate-100">
                  {step.title}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/assessment" className="btn-primary text-xs py-2.5 px-5">
              <span>Start with Pre-Training Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. ANNOUNCEMENTS & WORKSHOPS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="badge-pill bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 mb-1">
              Campus Activities
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 dark:text-white">
              {t('announcements.title')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {t('announcements.subtitle')}
            </p>
          </div>

          <Link
            to="/workshops"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
          >
            <span>{t('announcements.viewAll')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Workshop Highlight Card 1 */}
          <div className="lg:col-span-2 p-6 rounded-3xl bg-gradient-to-br from-brand-900 via-navy-900 to-slate-900 text-white shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950">
                  Featured Live Workshop
                </span>
                <span className="text-xs text-brand-200">
                  🗓️ {workshopsData[0].date} • {workshopsData[0].time}
                </span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                {workshopsData[0].title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                {workshopsData[0].description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs text-slate-300">
                <div className="p-2 rounded-xl bg-white/10">
                  <div className="font-semibold text-white">Venue</div>
                  <div className="text-[11px] truncate">{workshopsData[0].venue}</div>
                </div>
                <div className="p-2 rounded-xl bg-white/10">
                  <div className="font-semibold text-white">Language</div>
                  <div className="text-[11px]">{workshopsData[0].language}</div>
                </div>
                <div className="p-2 rounded-xl bg-white/10">
                  <div className="font-semibold text-white">Seats Left</div>
                  <div className="text-[11px] text-amber-300 font-bold">{workshopsData[0].seatsAvailable} of {workshopsData[0].totalSeats}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-xs text-slate-300 font-medium">Free student registration</span>
              <Link to="/workshops" className="px-4 py-2 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs shadow-md transition-all">
                {t('announcements.registerNow')}
              </Link>
            </div>
          </div>

          {/* Quick Notice List */}
          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-600" />
                Latest Cell Circulars
              </h3>

              <div className="space-y-3">
                {announcementsData.map((item) => (
                  <div key={item.id} className="pb-3 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-semibold text-brand-600 dark:text-brand-400">{item.tag}</span>
                      <span className="text-slate-400">{item.date}</span>
                    </div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-2">
                      {item.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/about"
              className="text-center py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200"
            >
              Learn More About DLASC Cell
            </Link>
          </div>
        </div>
      </section>

      {/* 6. PROJECT TARGETS & STATISTICAL METRICS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl bg-gradient-to-r from-brand-900 via-brand-800 to-indigo-900 text-white shadow-2xl relative overflow-hidden">
          
          <div className="relative z-10 max-w-3xl space-y-2 mb-8">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/20 text-white uppercase tracking-wider">
              {t('common.demoBadge')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
              Community Service Project Goals & Targets
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              In accordance with DLASC project guidelines, all figures represent student impact targets for the current academic year.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
            <div className="space-y-1">
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-cyan-300">50–100</div>
              <div className="text-xs font-bold text-white">Target Students Trained</div>
              <div className="text-[10px] text-slate-300">Focus on first-generation freshmen</div>
            </div>

            <div className="space-y-1">
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-cyan-300">3</div>
              <div className="text-xs font-bold text-white">Supported Languages</div>
              <div className="text-[10px] text-slate-300">Hindi, Punjabi, and English</div>
            </div>

            <div className="space-y-1">
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-cyan-300">14+</div>
              <div className="text-xs font-bold text-white">Reusable Guides Prepared</div>
              <div className="text-[10px] text-slate-300">For future student batches</div>
            </div>

            <div className="space-y-1">
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-cyan-300">&lt; 24h</div>
              <div className="text-xs font-bold text-white">Peer Help Response Aim</div>
              <div className="text-[10px] text-slate-300">Volunteer assistance cell</div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
        <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 dark:text-white">
          Ready to Build Your College Digital Confidence?
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
          Start exploring our interactive guides or connect directly with a DLASC student volunteer if you are stuck.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link to="/guides" className="btn-primary text-xs px-5 py-2.5">
            Browse All Guides
          </Link>
          <Link to="/help-desk" className="btn-secondary text-xs px-5 py-2.5">
            <HelpCircle className="w-4 h-4 text-brand-600" />
            Submit Help Desk Ticket
          </Link>
          <Link to="/login" className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-600">
            Try Demo Student Login →
          </Link>
        </div>
      </section>

    </div>
  );
};
