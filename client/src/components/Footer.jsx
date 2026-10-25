import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, ShieldAlert, Heart, ExternalLink, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Footer = () => {
  const { t, lang, setLanguage, languages } = useLanguage();

  return (
    <footer className="w-full bg-slate-900 text-slate-300 dark:bg-black border-t border-slate-800 transition-colors">
      
      {/* Top Cyber Safety Alert Strip */}
      <div className="bg-gradient-to-r from-rose-950/70 via-slate-900 to-amber-950/70 border-b border-rose-900/30 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-rose-300">
            <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
            <span>
              <strong>Cyber Fraud Emergency:</strong> Dial <strong>1930</strong> (National Cyber Crime Helpline) or report to <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="underline hover:text-white">cybercrime.gov.in</a> immediately.
            </span>
          </div>
          <Link
            to="/safety"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/30 font-medium transition-colors shrink-0"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Digital Safety Protocol</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-cyan p-0.5">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <img src="/logo.svg" alt="Digital Saathi" className="w-7 h-7" />
                </div>
              </div>
              <span className="font-heading font-extrabold text-xl text-white tracking-tight">
                Digital Saathi
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {t('footer.tagline')}
            </p>

            <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-[11px] text-slate-400">
              <div className="font-semibold text-slate-200 mb-1 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Digital Literacy & Academic Support Cell (DLASC)
              </div>
              {t('footer.projectNote')}
            </div>

            {/* Quick Language Switcher in Footer */}
            <div className="flex items-center gap-2 pt-1">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" /> Language:
              </span>
              <div className="flex gap-1.5">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={`px-2 py-0.5 rounded text-xs transition-colors ${
                      lang === l.code
                        ? 'bg-brand-600 text-white font-bold'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {l.native}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/" className="text-slate-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/guides" className="text-slate-400 hover:text-white transition-colors">All Learning Guides</Link></li>
              <li><Link to="/library" className="text-slate-400 hover:text-white transition-colors">Digital Library Corner</Link></li>
              <li><Link to="/quizzes" className="text-slate-400 hover:text-white transition-colors">Interactive Quiz Center</Link></li>
              <li><Link to="/assessment" className="text-amber-400 hover:text-amber-300 transition-colors font-medium">Pre & Post Skills Evaluation</Link></li>
              <li><Link to="/workshops" className="text-slate-400 hover:text-white transition-colors">Workshops & Events</Link></li>
            </ul>
          </div>

          {/* Learning Modules */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {t('footer.learningModules')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/guides/portal-lms" className="text-slate-400 hover:text-white transition-colors">Portal & College LMS</Link></li>
              <li><Link to="/guides/online-forms" className="text-slate-400 hover:text-white transition-colors">Exam & Scholarship Forms</Link></li>
              <li><Link to="/productivity" className="text-slate-400 hover:text-white transition-colors">Google Docs & Sheets</Link></li>
              <li><Link to="/coding" className="text-slate-400 hover:text-white transition-colors">Coding Starter & Git</Link></li>
              <li><Link to="/safety" className="text-slate-400 hover:text-white transition-colors">Cyber Safety & Anti-Fraud</Link></li>
              <li><Link to="/library" className="text-slate-400 hover:text-white transition-colors">DELNET & SWAYAM</Link></li>
            </ul>
          </div>

          {/* Support & Community */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {t('footer.supportCommunity')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/help-desk" className="text-slate-400 hover:text-white transition-colors">Student Help Desk</Link></li>
              <li><Link to="/volunteer" className="text-slate-400 hover:text-white transition-colors">Volunteer Portal</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-white transition-colors">About DLASC Initiative</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Feedback & Inquiries</Link></li>
              <li>
                <a
                  href="https://swayam.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                >
                  <span>SWAYAM Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://ndl.iitkgp.ac.in"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                >
                  <span>NDLI Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for rural & first-generation college students by DLASC.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px]">{t('footer.legal')}</span>
            <span>•</span>
            <span className="text-[11px]">Targets: 100 Students Trained | 3 Languages</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
