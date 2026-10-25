import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart, Users, Target, ShieldCheck, CheckCircle2, ArrowRight,
  Sparkles, Award, Globe, BookOpen, Layers
} from 'lucide-react';

export const About = () => {
  const steps = [
    { title: "Understand", desc: "Identified digital hurdles faced by rural and regional-medium freshmen: LMS barriers, cyber cafe costs, and OTP anxiety.", icon: "🔍" },
    { title: "Design", desc: "Structured simplified, multilingual visual learning guides and a dedicated 1-on-1 peer volunteer help desk.", icon: "🎨" },
    { title: "Build", desc: "Developed a modern, accessible web application with zero-laptop coding sandboxes and interactive tools.", icon: "💻" },
    { title: "Test", desc: "Conducted usability walkthroughs with first-year student cohorts across mobile phones and campus desktops.", icon: "🧪" },
    { title: "Deliver", desc: "Rolled out multilingual workshops, hands-on scholarship clinics, and downloadable academic guides.", icon: "🚀" },
    { title: "Evaluate", desc: "Measured student confidence growth via pre-training and post-training digital skills assessments.", icon: "📊" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header Banner */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 text-xs font-bold">
          <Heart className="w-3.5 h-3.5 fill-brand-600 text-brand-600" />
          <span>Student-Led Community Service Initiative</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
          About Digital Saathi & the DLASC Project
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          The <strong>Digital Literacy & Academic Support Cell (DLASC)</strong> is dedicated to bridging the digital divide for first-generation, rural, and Hindi/Punjabi-medium college students.
        </p>
      </div>

      {/* MISSION & VISION */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 rounded-3xl bg-gradient-to-br from-brand-900 via-navy-900 to-slate-900 text-white shadow-xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-cyan-300">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="font-heading font-bold text-xl text-white">Our Mission</h2>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            To ensure that no student suffers academic penalties, missed scholarships, or cyber fraud simply because they are using digital college tools for the first time. We replace fear with step-by-step confidence in the student's mother tongue.
          </p>
        </div>

        <div className="p-8 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center text-brand-600 dark:text-brand-400">
            <Globe className="w-6 h-6" />
          </div>
          <h2 className="font-heading font-bold text-xl text-slate-900 dark:text-white">Why Multilingual Matters</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Over 60% of students entering higher education in regional colleges completed their schooling in Hindi or Punjabi. Explaining technical concepts like NPCI Aadhaar seeding, LMS draft statuses, or 2FA in simple native terms democratizes digital dignity.
          </p>
        </div>
      </section>

      {/* 6-STAGE COMMUNITY SERVICE METHODOLOGY */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="badge-pill bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
            Project Framework
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 dark:text-white">
            The DLASC 6-Stage Methodology
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Our systematic approach: Understand → Design → Build → Test → Deliver → Evaluate.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{s.icon}</span>
                <span className="font-mono font-bold text-xs text-brand-600 dark:text-brand-400">
                  Phase 0{idx + 1}
                </span>
              </div>
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                {s.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TARGET BENEFICIARIES & IMPACT TARGETS */}
      <section className="p-8 rounded-3xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
        <h2 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
          Target Beneficiaries & Academic Commitments
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-300">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="font-bold text-brand-600 dark:text-brand-400 text-sm">1. First-Generation Freshmen</div>
            <p className="leading-relaxed">
              Students whose families have no prior experience with college portals, online fee gateways, or digital scholarship documentation.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="font-bold text-teal-600 dark:text-teal-400 text-sm">2. Rural College Learners</div>
            <p className="leading-relaxed">
              Students traveling from villages who previously spent ₹200–400 per form at cyber cafes due to lack of photo compression skills.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="font-bold text-amber-600 dark:text-amber-400 text-sm">3. Non-Laptop Coders</div>
            <p className="leading-relaxed">
              Enabling students without personal computers to practice real programming on their smartphones via free cloud sandboxes.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <div className="text-center space-y-4 pt-4">
        <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
          Want to volunteer or suggest an academic module?
        </h3>
        <div className="flex justify-center gap-3">
          <Link to="/contact" className="btn-primary text-xs py-2 px-5">
            Contact DLASC Cell
          </Link>
          <Link to="/guides" className="btn-secondary text-xs py-2 px-5">
            Explore Learning Guides
          </Link>
        </div>
      </div>

    </div>
  );
};
