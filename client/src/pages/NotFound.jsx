import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, BookOpen, HelpCircle } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md space-y-6">
        
        <div className="w-20 h-20 rounded-3xl bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto shadow-inner">
          <Compass className="w-10 h-10 animate-spin-slow" />
        </div>

        <div className="space-y-2">
          <span className="font-mono font-bold text-sm text-brand-600 dark:text-brand-400">
            Error 404
          </span>
          <h1 className="font-heading font-extrabold text-3xl text-slate-900 dark:text-white">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            The page or guide you are looking for does not exist or has been relocated to another learning section.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/" className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5">
            <Home className="w-3.5 h-3.5" />
            <span>Go to Home</span>
          </Link>
          <Link to="/guides" className="btn-secondary text-xs py-2 px-4 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Browse Guides</span>
          </Link>
          <Link to="/help-desk" className="btn-secondary text-xs py-2 px-4 flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Help Desk</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
