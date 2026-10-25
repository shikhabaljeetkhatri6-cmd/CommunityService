import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp, CheckCircle2, ArrowRight, Award,
  Sparkles, RefreshCw, BarChart3, HelpCircle, Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useProgress } from '../context/ProgressContext';
import { skillsAssessmentQuestions } from '../data/quizData';

export const SkillsAssessment = () => {
  const { assessment, saveAssessment } = useProgress();

  const [assessmentType, setAssessmentType] = useState('postTraining');
  const [selectedScores, setSelectedScores] = useState(() => {
    return assessment.postTraining?.scores || {
      'eval-1': 4,
      'eval-2': 4,
      'eval-3': 3,
      'eval-4': 4,
      'eval-5': 4,
    };
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSelectLevel = (qId, score) => {
    setSelectedScores(prev => ({ ...prev, [qId]: score }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    saveAssessment(assessmentType, selectedScores);
    setSubmitted(true);
    confetti({ particleCount: 50, spread: 60 });
  };

  const preTotal = assessment.preTraining?.totalScore || 8;
  const postTotal = assessment.postTraining?.totalScore || 19;
  const prePercent = Math.round((preTotal / 20) * 100);
  const postPercent = Math.round((postTotal / 20) * 100);
  const improvement = postPercent - prePercent;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>DLASC Evaluation Methodology</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          Digital Skills Confidence Assessment (Pre vs Post)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          The DLASC community project evaluates student digital empowerment before and after accessing our guides. Rate your confidence across 5 essential college digital domains.
        </p>
      </div>

      {/* IMPACT SUMMARY CARD */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-brand-900 via-indigo-900 to-slate-900 text-white shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
              Measured Student Impact
            </span>
            <h2 className="font-heading font-bold text-lg text-white">
              Digital Independence Growth
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-300">Confidence Gain:</span>
            <span className="text-xl font-heading font-extrabold text-emerald-400">
              +{improvement}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-3.5 rounded-2xl bg-white/10 space-y-1">
            <div className="text-xs text-slate-300">Pre-Training Baseline</div>
            <div className="text-2xl font-bold text-amber-300">{prePercent}%</div>
            <div className="text-[10px] text-slate-400">{preTotal} / 20 Points (Hesitant)</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/10 space-y-1">
            <div className="text-xs text-slate-300">Post-Training Proficiency</div>
            <div className="text-2xl font-bold text-cyan-300">{postPercent}%</div>
            <div className="text-[10px] text-emerald-300 font-semibold">{postTotal} / 20 Points (Confident)</div>
          </div>
        </div>
      </div>

      {/* ASSESSMENT MODE SWITCHER */}
      <div className="flex p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 gap-1 text-xs">
        <button
          onClick={() => { setAssessmentType('preTraining'); setSubmitted(false); }}
          className={`flex-1 py-2.5 rounded-xl font-bold transition-all ${
            assessmentType === 'preTraining'
              ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          1. Pre-Training Baseline Assessment
        </button>
        <button
          onClick={() => { setAssessmentType('postTraining'); setSubmitted(false); }}
          className={`flex-1 py-2.5 rounded-xl font-bold transition-all ${
            assessmentType === 'postTraining'
              ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          2. Post-Training Impact Assessment
        </button>
      </div>

      {/* QUESTIONS FORM */}
      <form onSubmit={handleSave} className="space-y-6">
        {skillsAssessmentQuestions.map((q, idx) => (
          <div
            key={q.id}
            className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-brand-100 dark:bg-brand-900/50 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold text-xs">
                {idx + 1}
              </span>
              <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                {q.skill}
              </span>
            </div>

            <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
              {q.question}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {q.levels.map((lvl) => {
                const isSelected = selectedScores[q.id] === lvl.score;

                return (
                  <button
                    type="button"
                    key={lvl.score}
                    onClick={() => handleSelectLevel(q.id, lvl.score)}
                    className={`p-3.5 rounded-2xl border text-left transition-all space-y-1 ${
                      isSelected
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/60 shadow-xs'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-bold ${isSelected ? 'text-brand-700 dark:text-brand-300' : 'text-slate-800 dark:text-slate-200'}`}>
                        {lvl.label}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        Level {lvl.score} / 4
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {lvl.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="flex items-center justify-between pt-4">
          <Link to="/analytics" className="btn-secondary text-xs py-2 px-4">
            <BarChart3 className="w-4 h-4" />
            <span>View Recharts Analytics</span>
          </Link>

          <button
            type="submit"
            className="btn-primary text-xs py-2.5 px-6 shadow-md shadow-brand-500/25"
          >
            <span>Save Assessment Score</span>
            <Check className="w-4 h-4" />
          </button>
        </div>
      </form>

      {submitted && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Evaluation survey saved! Check updated graphs on your Learning Analytics page.</span>
        </div>
      )}

    </div>
  );
};
