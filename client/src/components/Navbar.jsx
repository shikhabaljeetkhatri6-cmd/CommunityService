import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu, X, ChevronDown, User, ShieldCheck, LogOut,
  Sparkles, BookOpen, Layers, ShieldAlert, Award, HelpCircle, Calendar, GraduationCap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSelector } from './LanguageSelector';

export const Navbar = () => {
  const { user, isAuthenticated, isVolunteer, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [guidesDropdown, setGuidesDropdown] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  const guidesRef = useRef(null);
  const userRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (guidesRef.current && !guidesRef.current.contains(e.target)) {
        setGuidesDropdown(false);
      }
      if (userRef.current && !userRef.current.contains(e.target)) {
        setUserDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Close mobile menu on route change
  const handleNavClick = () => {
    setMobileMenuOpen(false);
    setGuidesDropdown(false);
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-xl text-xs font-medium transition-all ${
      isActive
        ? 'text-brand-600 dark:text-brand-400 bg-brand-50/80 dark:bg-brand-950/60 font-semibold'
        : 'text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-navy-950/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand Identity */}
          <Link to="/" onClick={handleNavClick} className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-accent-cyan p-0.5 shadow-md shadow-brand-500/25 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white dark:bg-navy-950 rounded-[10px] flex items-center justify-center overflow-hidden">
                <img src="/logo.svg" alt="Digital Saathi" className="w-8 h-8" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-lg tracking-tight gradient-text-blue">
                  Digital Saathi
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
                  DLASC
                </span>
              </div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                Digital Literacy & Support Cell
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink to="/" className={navLinkClass}>
              {t('nav.home')}
            </NavLink>

            {/* Guides Dropdown */}
            <div className="relative" ref={guidesRef}>
              <button
                onClick={() => setGuidesDropdown(!guidesDropdown)}
                className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60 transition-all"
              >
                <span>{t('nav.guides')}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${guidesDropdown ? 'rotate-180' : ''}`} />
              </button>

              {guidesDropdown && (
                <div className="absolute left-0 mt-2 w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-2 z-50 animate-fade-in">
                  <Link
                    to="/guides"
                    onClick={() => setGuidesDropdown(false)}
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">All Learning Guides</div>
                      <div className="text-[10px] text-slate-500">14 comprehensive student guides</div>
                    </div>
                  </Link>

                  <Link
                    to="/guides/portal-lms"
                    onClick={() => setGuidesDropdown(false)}
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="p-1.5 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">{t('nav.portalLms')}</div>
                      <div className="text-[10px] text-slate-500">Moodle, attendance & notes</div>
                    </div>
                  </Link>

                  <Link
                    to="/guides/online-forms"
                    onClick={() => setGuidesDropdown(false)}
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="p-1.5 rounded-lg bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">{t('nav.forms')}</div>
                      <div className="text-[10px] text-slate-500">NSP scholarships & exam forms</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <NavLink to="/library" className={navLinkClass}>
              {t('nav.library')}
            </NavLink>
            <NavLink to="/productivity" className={navLinkClass}>
              {t('nav.productivity')}
            </NavLink>
            <NavLink to="/coding" className={navLinkClass}>
              {t('nav.coding')}
            </NavLink>
            <NavLink to="/safety" className={navLinkClass}>
              <span className="flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                {t('nav.safety')}
              </span>
            </NavLink>
            <NavLink to="/quizzes" className={navLinkClass}>
              <span className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                {t('nav.quizzes')}
              </span>
            </NavLink>
            <NavLink to="/help-desk" className={navLinkClass}>
              {t('nav.helpDesk')}
            </NavLink>
            <NavLink to="/workshops" className={navLinkClass}>
              {t('nav.workshops')}
            </NavLink>
          </nav>

          {/* Right Controls: Theme, Language, User/Auth */}
          <div className="flex items-center gap-2">
            <LanguageSelector />
            <ThemeToggle />

            {isAuthenticated ? (
              <div className="relative ml-1" ref={userRef}>
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className="flex items-center gap-2 p-1.5 pr-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-brand-400 transition-all"
                  aria-label="User menu"
                >
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-600 to-accent-cyan flex items-center justify-center text-white text-xs font-bold shadow-xs">
                    {user?.name ? user.name.charAt(0) : 'U'}
                  </div>
                  <div className="hidden sm:flex flex-col text-left">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-tight">
                      {user?.name?.split(' ')[0] || 'Student'}
                    </span>
                    <span className="text-[10px] text-brand-600 dark:text-brand-400 font-medium">
                      {isVolunteer ? 'Volunteer' : 'Student'}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {userDropdown && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl py-2 z-50 animate-fade-in">
                    <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-100">{user?.name}</div>
                      <div className="text-[10px] text-slate-500 truncate">{user?.email}</div>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
                        {user?.course || 'Student'}
                      </span>
                    </div>

                    <Link
                      to="/dashboard"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <User className="w-4 h-4 text-brand-500" />
                      <span>{t('nav.dashboard')}</span>
                    </Link>

                    <Link
                      to="/analytics"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span>Learning Analytics</span>
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <GraduationCap className="w-4 h-4 text-indigo-500" />
                      <span>{t('nav.profile')}</span>
                    </Link>

                    {isVolunteer && (
                      <Link
                        to="/volunteer"
                        onClick={() => setUserDropdown(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>{t('nav.volunteer')}</span>
                      </Link>
                    )}

                    <div className="border-t border-slate-100 dark:border-slate-800 my-1"></div>

                    <button
                      onClick={() => {
                        logout();
                        setUserDropdown(false);
                        navigate('/');
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-left font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{t('nav.logout')}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2 ml-1">
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-brand-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/register"
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 shadow-sm shadow-brand-500/30 transition-all"
                >
                  {t('nav.register')}
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:ring-2 focus:ring-brand-500"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-navy-950/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-1 shadow-2xl animate-slide-up max-h-[85vh] overflow-y-auto">
          {!isAuthenticated && (
            <div className="grid grid-cols-2 gap-2 pb-3 mb-2 border-b border-slate-100 dark:border-slate-800">
              <Link
                to="/login"
                onClick={handleNavClick}
                className="btn-secondary text-center py-2 text-xs"
              >
                {t('nav.login')}
              </Link>
              <Link
                to="/register"
                onClick={handleNavClick}
                className="btn-primary text-center py-2 text-xs"
              >
                {t('nav.register')}
              </Link>
            </div>
          )}

          <Link to="/" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800">
            {t('nav.home')}
          </Link>
          <Link to="/guides" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800">
            📚 {t('nav.guides')}
          </Link>
          <Link to="/guides/portal-lms" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800 pl-6">
            ↳ {t('nav.portalLms')}
          </Link>
          <Link to="/guides/online-forms" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800 pl-6">
            ↳ {t('nav.forms')}
          </Link>
          <Link to="/library" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800">
            📖 {t('nav.library')}
          </Link>
          <Link to="/productivity" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800">
            ⚡ {t('nav.productivity')}
          </Link>
          <Link to="/coding" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800">
            💻 {t('nav.coding')}
          </Link>
          <Link to="/safety" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-800">
            🛡️ {t('nav.safety')}
          </Link>
          <Link to="/quizzes" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800">
            🏆 {t('nav.quizzes')}
          </Link>
          <Link to="/help-desk" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800">
            🤝 {t('nav.helpDesk')}
          </Link>
          <Link to="/workshops" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800">
            📅 {t('nav.workshops')}
          </Link>
          <Link to="/about" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800">
            ℹ️ {t('nav.about')}
          </Link>
          <Link to="/contact" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800">
            ✉️ {t('nav.contact')}
          </Link>

          {isAuthenticated && (
            <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-800 space-y-1">
              <Link to="/dashboard" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-semibold text-brand-600 dark:text-brand-400">
                📊 {t('nav.dashboard')}
              </Link>
              <Link to="/analytics" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200">
                📈 Learning Analytics
              </Link>
              <Link to="/profile" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200">
                👤 {t('nav.profile')}
              </Link>
              {isVolunteer && (
                <Link to="/volunteer" onClick={handleNavClick} className="block px-3 py-2 rounded-xl text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  🛡️ {t('nav.volunteer')}
                </Link>
              )}
              <button
                onClick={() => {
                  logout();
                  handleNavClick();
                  navigate('/');
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-rose-600 dark:text-rose-400"
              >
                🚪 {t('nav.logout')}
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
