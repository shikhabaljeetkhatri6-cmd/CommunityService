import React, { useState } from 'react';
import {
  Calendar, Clock, MapPin, Users, CheckCircle2, ArrowRight,
  Sparkles, AlertCircle, Share2, Award, Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useProgress } from '../context/ProgressContext';
import { workshopsData, announcementsData, pastHighlights } from '../data/workshopsData';

export const Workshops = () => {
  const { registeredWorkshops, registerWorkshop } = useProgress();

  const [registeringWs, setRegisteringWs] = useState(null);
  const [successWs, setSuccessWs] = useState(null);
  const [studentRoll, setStudentRoll] = useState('');
  const [studentName, setStudentName] = useState('');

  const handleOpenRegister = (ws) => {
    setRegisteringWs(ws);
    setSuccessWs(null);
  };

  const handleConfirmRegister = (e) => {
    e.preventDefault();
    if (registeringWs) {
      registerWorkshop(registeringWs.id);
      setSuccessWs(registeringWs);
      setRegisteringWs(null);
      confetti({ particleCount: 50, spread: 60 });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold">
          <Calendar className="w-3.5 h-3.5" />
          <span>Campus Learning Circles</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          Workshops, Bootcamps & Campus Announcements
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Join free, hands-on digital literacy clinics led by trained student mentors. Bring your phone or laptop and get personal guidance in Hindi, Punjabi, and English.
        </p>
      </div>

      {/* SAMPLE ANNOUNCEMENT NOTICE */}
      <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-navy-900 border border-blue-200 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-300 flex items-center gap-2">
        <AlertCircle className="w-4 h-4 text-brand-600 shrink-0" />
        <span>
          <strong>Project Target Notice:</strong> Workshop dates and locations represent scheduled community service demonstration sessions organized by DLASC volunteers.
        </span>
      </div>

      {/* 1. UPCOMING WORKSHOPS LIST */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
            Upcoming Practical Workshops
          </h2>
          <span className="text-xs text-slate-500">100% Free for College Students</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {workshopsData.map((ws) => {
            const isRegistered = registeredWorkshops.includes(ws.id);

            return (
              <div
                key={ws.id}
                className="p-6 rounded-3xl glass-card-hover border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                      {ws.badge}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500">
                      {ws.mode}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white leading-snug">
                    {ws.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {ws.description}
                  </p>

                  {/* Metadata Chips */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-brand-600" />
                      <span>{ws.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand-600" />
                      <span>{ws.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5 truncate">
                      <MapPin className="w-3.5 h-3.5 text-brand-600" />
                      <span className="truncate">{ws.venue}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-brand-600" />
                      <span className="font-bold text-slate-700 dark:text-slate-200">{ws.seatsAvailable} seats remaining</span>
                    </div>
                  </div>

                  {/* Key Takeaways */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1.5 text-[11px]">
                    <div className="font-bold text-slate-700 dark:text-slate-300">Key Learnings:</div>
                    <ul className="space-y-1 text-slate-600 dark:text-slate-400">
                      {ws.keyTakeaways.map((takeaway, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Registration Action */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Instructor: {ws.instructor}</span>

                  {isRegistered ? (
                    <span className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold text-xs flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Registered ✓</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => handleOpenRegister(ws)}
                      className="btn-primary text-xs py-2 px-5 shadow-sm"
                    >
                      <span>Register Free</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. CELL ANNOUNCEMENTS */}
      <section className="space-y-6">
        <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
          Digital Literacy & Academic Support Cell (DLASC) Circulars
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {announcementsData.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full font-bold bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 text-[10px]">
                    {item.tag}
                  </span>
                  <span className="text-slate-400 text-[11px]">{item.date}</span>
                </div>

                <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-semibold text-brand-600 dark:text-brand-400">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PAST WORKSHOP HIGHLIGHTS */}
      <section className="p-8 rounded-3xl bg-slate-900 text-white space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
            Community Service Milestones
          </span>
          <h2 className="font-heading font-bold text-xl text-white">
            Past Digital Literacy Campaign Highlights
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pastHighlights.map((hl, i) => (
            <div key={i} className="p-5 rounded-2xl bg-slate-800 border border-slate-700 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-cyan-300">{hl.date}</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold text-[10px]">
                  {hl.beneficiaries}
                </span>
              </div>
              <h4 className="font-bold text-base text-white">{hl.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{hl.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REGISTRATION MODAL */}
      {registeringWs && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="max-w-md w-full p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-600 dark:text-brand-400">
                Free Student Registration
              </span>
              <button
                onClick={() => setRegisteringWs(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                {registeringWs.title}
              </h3>
              <p className="text-xs text-slate-500">
                {registeringWs.date} • {registeringWs.time} ({registeringWs.venue})
              </p>
            </div>

            <form onSubmit={handleConfirmRegister} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  Student Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Amanpreet Singh"
                  defaultValue="Amanpreet Singh"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">
                  College Roll Number
                </label>
                <input
                  type="text"
                  placeholder="e.g. 2026/BCA/042"
                  defaultValue="2026/BCA/042"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRegisteringWs(null)}
                  className="btn-secondary text-xs py-2 px-4"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary text-xs py-2 px-5"
                >
                  Confirm Free Seat ✓
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
