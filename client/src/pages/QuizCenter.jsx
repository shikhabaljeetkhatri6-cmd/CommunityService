import React, { useState } from 'react';
import {
  Award, CheckCircle2, XCircle, ArrowRight, ArrowLeft,
  RotateCcw, Sparkles, ChevronRight, Check, HelpCircle, Trophy
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useProgress } from '../context/ProgressContext';
import { quizCategories } from '../data/quizData';

export const QuizCenter = () => {
  const { quizScores, recordQuizResult } = useProgress();

  const [activeCategory, setActiveCategory] = useState(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const startQuiz = (category) => {
    setActiveCategory(category);
    setCurrentQuestionIdx(0);
    setUserAnswers({});
    setQuizSubmitted(false);
  };

  const handleSelectOption = (questionId, optionIdx) => {
    if (quizSubmitted) return;
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: optionIdx
    }));
  };

  const handleNext = () => {
    if (activeCategory && currentQuestionIdx < activeCategory.questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(prev => prev - 1);
    }
  };

  const handleSubmitQuiz = () => {
    if (!activeCategory) return;

    let score = 0;
    activeCategory.questions.forEach((q) => {
      if (userAnswers[q.id] === q.correct) {
        score += 1;
      }
    });

    setQuizSubmitted(true);
    recordQuizResult(activeCategory.id, score, activeCategory.questions.length);

    if (score / activeCategory.questions.length >= 0.7) {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setUserAnswers({});
    setQuizSubmitted(false);
  };

  // If in active quiz mode
  if (activeCategory) {
    const questions = activeCategory.questions;
    const currentQ = questions[currentQuestionIdx];
    const isAnswered = userAnswers[currentQ.id] !== undefined;
    const allAnswered = questions.every(q => userAnswers[q.id] !== undefined);

    let calculatedScore = 0;
    if (quizSubmitted) {
      questions.forEach((q) => {
        if (userAnswers[q.id] === q.correct) calculatedScore += 1;
      });
    }

    const percentage = Math.round((calculatedScore / questions.length) * 100);

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        
        {/* Top Back bar */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setActiveCategory(null)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Quizzes</span>
          </button>

          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
            {activeCategory.name}
          </span>
        </div>

        {/* QUIZ ACTIVE VIEW */}
        {!quizSubmitted ? (
          <div className="p-6 sm:p-8 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
            
            {/* Progress Bar & Counter */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>Question {currentQuestionIdx + 1} of {questions.length}</span>
                <span>{Math.round(((currentQuestionIdx + 1) / questions.length) * 100)}% Completed</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-brand-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIdx + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question Text */}
            <h2 className="font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">
              {currentQ.question}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                const isSelected = userAnswers[currentQ.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(currentQ.id, idx)}
                    className={`w-full p-4 rounded-2xl border text-xs sm:text-sm text-left transition-all flex items-start gap-3 ${
                      isSelected
                        ? 'border-brand-500 bg-brand-50/80 dark:bg-brand-950/60 text-brand-900 dark:text-brand-200 font-semibold shadow-xs'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                      isSelected ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handlePrev}
                disabled={currentQuestionIdx === 0}
                className="btn-secondary text-xs py-2 px-4 disabled:opacity-40"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              {currentQuestionIdx < questions.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="btn-primary text-xs py-2 px-5"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmitQuiz}
                  className="btn-primary text-xs py-2 px-6 bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20"
                >
                  <span>Submit Quiz Now</span>
                  <Check className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>
        ) : (
          /* QUIZ SCORE & EXPLANATION REPORT */
          <div className="space-y-6 animate-fade-in">
            {/* Score Summary Box */}
            <div className="p-8 rounded-3xl glass-card border border-brand-200 dark:border-slate-800 shadow-2xl text-center space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto shadow-inner">
                <Trophy className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                  {percentage >= 70 ? '🎉 Outstanding Performance!' : 'Keep Practicing!'}
                </h2>
                <p className="text-xs text-slate-500">
                  You scored <strong className="text-slate-800 dark:text-white">{calculatedScore} out of {questions.length}</strong> ({percentage}%) in {activeCategory.name}
                </p>
              </div>

              {percentage >= 70 && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Unlocked Badge: {activeCategory.badge}</span>
                </div>
              )}

              <div className="flex items-center justify-center gap-3 pt-3">
                <button onClick={resetQuiz} className="btn-secondary text-xs py-2 px-4 flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retry Quiz</span>
                </button>
                <button onClick={() => setActiveCategory(null)} className="btn-primary text-xs py-2 px-4">
                  Browse Other Quizzes
                </button>
              </div>
            </div>

            {/* Answer Explanations List */}
            <div className="space-y-4">
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                Detailed Answers & Learning Explanations
              </h3>

              {questions.map((q, idx) => {
                const userAns = userAnswers[q.id];
                const isCorrect = userAns === q.correct;

                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-2xl border text-xs space-y-3 ${
                      isCorrect
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40'
                        : 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/40'
                    }`}
                  >
                    <div className="flex items-start gap-2 justify-between">
                      <div className="font-bold text-slate-900 dark:text-slate-100 flex items-start gap-2">
                        <span>{idx + 1}.</span>
                        <span>{q.question}</span>
                      </div>
                      {isCorrect ? (
                        <span className="text-emerald-600 font-bold shrink-0 flex items-center gap-1 text-[11px]">
                          <CheckCircle2 className="w-4 h-4" /> Correct
                        </span>
                      ) : (
                        <span className="text-rose-600 font-bold shrink-0 flex items-center gap-1 text-[11px]">
                          <XCircle className="w-4 h-4" /> Incorrect
                        </span>
                      )}
                    </div>

                    <div className="space-y-1 text-[11px]">
                      <div className="text-slate-600 dark:text-slate-400">
                        <strong>Your answer: </strong>
                        <span className={isCorrect ? 'text-emerald-700 dark:text-emerald-300 font-semibold' : 'text-rose-700 dark:text-rose-400 line-through'}>
                          {userAns !== undefined ? q.options[userAns] : 'Not answered'}
                        </span>
                      </div>

                      {!isCorrect && (
                        <div className="text-emerald-700 dark:text-emerald-300">
                          <strong>Correct answer: </strong>
                          <span className="font-semibold">{q.options[q.correct]}</span>
                        </div>
                      )}
                    </div>

                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
                      <strong>💡 Why: </strong>{q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // DEFAULT VIEW: LIST OF QUIZ CATEGORIES
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-brand-600 dark:text-brand-400">
          <Award className="w-4 h-4 text-amber-500" />
          <span>Interactive Skills Testing</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          Digital Literacy Quiz Center
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Take interactive 5-question micro-assessments across all 6 core domains. Receive instant scoring, clear explanations, and unlock achievement badges.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quizCategories.map((cat) => {
          const attempt = quizScores.find(q => q.categoryId === cat.id);

          return (
            <div
              key={cat.id}
              className="p-6 rounded-3xl glass-card-hover border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300">
                    {cat.questions.length} Questions
                  </span>

                  {attempt && (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Best: {attempt.percentage}%
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {cat.description}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 flex items-center justify-between">
                  <span>Badge Reward:</span>
                  <strong className="text-amber-600 dark:text-amber-400 font-semibold">{cat.badge}</strong>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Takes ~4 minutes</span>
                <button
                  onClick={() => startQuiz(cat)}
                  className="btn-primary text-xs py-2 px-4 shadow-sm"
                >
                  <span>{attempt ? 'Retake Quiz' : 'Start Quiz'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
