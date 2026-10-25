import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, CheckCircle2, Clock, Award,
  HelpCircle, Sparkles, AlertCircle, Share2, Bookmark, Check,
  ChevronLeft, ChevronRight, Lock, BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';
import { useProgress } from '../context/ProgressContext';
import { guidesData } from '../data/guidesData';

export const GuideDetail = () => {
  const { id } = useParams();
  const { t, lang } = useLanguage();
  const { toggleGuideCompletion, isGuideCompleted } = useProgress();
  const navigate = useNavigate();

  // Find guide by id or slug
  const guideIndex = guidesData.findIndex(g => g.id === id || g.slug === id);
  const guide = guideIndex !== -1 ? guidesData[guideIndex] : guidesData[0];

  const prevGuide = guideIndex > 0 ? guidesData[guideIndex - 1] : null;
  const nextGuide = guideIndex < guidesData.length - 1 ? guidesData[guideIndex + 1] : null;

  const isCompleted = isGuideCompleted(guide.id);

  // Quiz state for this guide
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const guideTitle = guide.translations[lang]?.title || guide.translations.en.title;
  const guideSummary = guide.translations[lang]?.summary || guide.translations.en.summary;
  const isTranslated = !!guide.translations[lang];

  const handleToggleComplete = () => {
    toggleGuideCompletion(guide.id);
    if (!isCompleted) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const miniQuiz = guide.quiz && guide.quiz.length > 0 ? guide.quiz[0] : null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      
      {/* Top Breadcrumb & Navigation */}
      <div className="flex items-center justify-between">
        <Link
          to="/guides"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Guides</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 text-xs flex items-center gap-1 transition-all"
            title="Share guide link"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{copiedLink ? 'Copied' : 'Share'}</span>
          </button>

          <button
            onClick={handleToggleComplete}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
              isCompleted
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'btn-primary'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Completed ✓' : t('common.markComplete')}</span>
          </button>
        </div>
      </div>

      {/* Untranslated warning banner if applicable */}
      {!isTranslated && lang !== 'en' && (
        <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
          <span>{t('common.translationComingSoon')}</span>
        </div>
      )}

      {/* Header Info */}
      <div className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
            {guide.category}
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {guide.difficulty}
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            <span>{guide.readTime} min read</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
          {guideTitle}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {guideSummary}
        </p>

        {/* Prerequisites Box */}
        {guide.prerequisites && (
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <span>📋 What you will need before starting:</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-400">
              {guide.prerequisites.map((req, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0"></span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Step by Step Procedures */}
      <div className="space-y-8">
        <h2 className="text-lg font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span>Step-by-Step Instructions</span>
          <span className="text-xs font-normal text-slate-500">({guide.steps.length} sequential steps)</span>
        </h2>

        <div className="space-y-6">
          {guide.steps.map((step) => (
            <div
              key={step.stepNumber}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4"
            >
              {/* Step Title Header */}
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-cyan text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-sm">
                  {step.stepNumber}
                </div>
                <div className="space-y-1 flex-1">
                  <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                    {step.heading}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                    {step.detail}
                  </p>
                </div>
              </div>

              {/* Mock UI Preview if provided */}
              {step.mockUi && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 space-y-1.5 font-mono text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold">
                    <Lock className="w-3.5 h-3.5" />
                    <span>{step.mockUi.status}</span>
                  </div>
                  <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 truncate">
                    {step.mockUi.url}
                  </div>
                </div>
              )}

              {/* Pro Tip Box */}
              {step.tip && (
                <div className="p-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/40 text-xs text-blue-900 dark:text-blue-300 flex items-start gap-2">
                  <span className="text-sm">💡</span>
                  <div>
                    <span className="font-bold">Saathi Pro Tip: </span>
                    <span>{step.tip}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mini Knowledge-Check Quiz */}
      {miniQuiz && (
        <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-50/60 via-brand-50/40 to-slate-50 dark:from-navy-900/60 dark:via-slate-900 dark:to-slate-900 border border-brand-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
              Quick Knowledge Check
            </h3>
          </div>

          <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
            {miniQuiz.question}
          </p>

          <div className="space-y-2">
            {miniQuiz.options.map((option, idx) => {
              const isSelected = selectedAnswer === idx;
              let btnStyle = "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-brand-400 text-slate-700 dark:text-slate-200";

              if (quizSubmitted) {
                if (idx === miniQuiz.correct) {
                  btnStyle = "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-semibold";
                } else if (isSelected) {
                  btnStyle = "bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-800 dark:text-rose-300 line-through";
                }
              } else if (isSelected) {
                btnStyle = "bg-brand-50 dark:bg-brand-950/50 border-brand-500 text-brand-700 dark:text-brand-300 font-semibold";
              }

              return (
                <button
                  key={idx}
                  disabled={quizSubmitted}
                  onClick={() => setSelectedAnswer(idx)}
                  className={`w-full p-3 rounded-xl border text-xs sm:text-sm text-left transition-all ${btnStyle}`}
                >
                  <span className="font-mono font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {!quizSubmitted ? (
            <button
              onClick={() => {
                if (selectedAnswer !== null) {
                  setQuizSubmitted(true);
                  if (selectedAnswer === miniQuiz.correct) {
                    confetti({ particleCount: 30, spread: 50 });
                  }
                }
              }}
              disabled={selectedAnswer === null}
              className="btn-primary text-xs py-2 px-4 disabled:opacity-50"
            >
              Check Answer
            </button>
          ) : (
            <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
              <div className="font-bold text-slate-800 dark:text-white">
                {selectedAnswer === miniQuiz.correct ? '🎉 Correct!' : '❌ Not quite!'}
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {miniQuiz.explanation}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Mark Complete Callout Bar */}
      <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-sm text-slate-900 dark:text-white">
            Finished reading this guide?
          </h4>
          <p className="text-xs text-slate-500">
            Marking guides as completed helps you track your academic progress on your student dashboard.
          </p>
        </div>

        <button
          onClick={handleToggleComplete}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md ${
            isCompleted
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'btn-primary'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Completed ✓ (Click to Undo)' : 'Mark as Completed'}</span>
        </button>
      </div>

      {/* Bottom Previous & Next Guide Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
        {prevGuide ? (
          <Link
            to={`/guides/${prevGuide.slug}`}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-brand-400 bg-white dark:bg-slate-900 text-left transition-all space-y-1 group"
          >
            <div className="text-[10px] text-slate-400 flex items-center gap-1 font-semibold uppercase tracking-wider">
              <ChevronLeft className="w-3.5 h-3.5" /> Previous Guide
            </div>
            <div className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-brand-600 truncate">
              {prevGuide.translations[lang]?.title || prevGuide.translations.en.title}
            </div>
          </Link>
        ) : <div />}

        {nextGuide ? (
          <Link
            to={`/guides/${nextGuide.slug}`}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-brand-400 bg-white dark:bg-slate-900 text-right transition-all space-y-1 group"
          >
            <div className="text-[10px] text-slate-400 flex items-center justify-end gap-1 font-semibold uppercase tracking-wider">
              Next Guide <ChevronRight className="w-3.5 h-3.5" />
            </div>
            <div className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-brand-600 truncate">
              {nextGuide.translations[lang]?.title || nextGuide.translations.en.title}
            </div>
          </Link>
        ) : <div />}
      </div>

      {/* Need 1-on-1 Help Desk Card */}
      <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 flex items-center justify-between text-xs">
        <span className="text-slate-600 dark:text-slate-300">
          Still stuck on this step or receiving a unique portal error?
        </span>
        <Link to="/help-desk" className="font-bold text-brand-600 dark:text-brand-400 hover:underline">
          Ask Help Desk Volunteer →
        </Link>
      </div>

    </div>
  );
};
