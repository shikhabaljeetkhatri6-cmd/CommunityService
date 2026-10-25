import React, { useState } from 'react';
import {
  ShieldCheck, CheckCircle2, AlertTriangle, FileText,
  BookOpen, Lock, Terminal, ArrowRight, Laptop, Award
} from 'lucide-react';

export const TechPreview = () => {
  const [activeTab, setActiveTab] = useState('lms');

  return (
    <div className="relative mx-auto max-w-lg lg:max-w-none w-full">
      
      {/* Decorative gradient blur background */}
      <div className="absolute -top-6 -left-6 w-72 h-72 bg-brand-500/20 dark:bg-brand-500/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-accent-cyan/20 dark:bg-accent-cyan/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Terminal / App Window Card */}
      <div className="relative rounded-2xl glass-card overflow-hidden shadow-2xl border border-slate-200/90 dark:border-slate-700/80 transition-all">
        
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
            <span className="ml-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
              saathi.college.edu.in/interactive-preview
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold">
            <Lock className="w-3 h-3" />
            <span>Secure SSL</span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-1.5 gap-1 text-xs">
          <button
            onClick={() => setActiveTab('lms')}
            className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all text-center ${
              activeTab === 'lms'
                ? 'bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-sm font-semibold'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            LMS Guide
          </button>
          <button
            onClick={() => setActiveTab('forms')}
            className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all text-center ${
              activeTab === 'forms'
                ? 'bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-sm font-semibold'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Online Forms
          </button>
          <button
            onClick={() => setActiveTab('safety')}
            className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all text-center ${
              activeTab === 'safety'
                ? 'bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-400 shadow-sm font-semibold'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Safety Shield
          </button>
          <button
            onClick={() => setActiveTab('coding')}
            className={`flex-1 py-1.5 px-2 rounded-lg font-medium transition-all text-center ${
              activeTab === 'coding'
                ? 'bg-white dark:bg-slate-800 text-amber-600 dark:text-amber-400 shadow-sm font-semibold'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Code Sandbox
          </button>
        </div>

        {/* Interactive Tab Content */}
        <div className="p-5 min-h-[300px]">
          
          {/* TAB 1: LMS */}
          {activeTab === 'lms' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Laptop className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Student Portal: Semester 1</div>
                    <div className="text-[10px] text-slate-500">Enrolled Courses & Active Tasks</div>
                  </div>
                </div>
                <span className="badge-pill bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" /> All Synchronized
                </span>
              </div>

              {/* Course Item 1 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    BCA-101: Programming in C
                  </div>
                  <div className="text-[10px] text-slate-500">Assignment 2: Array Structures</div>
                </div>
                <span className="text-[10px] font-bold px-2 py-1 rounded-md bg-emerald-500 text-white shadow-xs">
                  Submitted for Grading ✓
                </span>
              </div>

              {/* Course Item 2 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    BCA-102: Discrete Mathematics
                  </div>
                  <div className="text-[10px] text-slate-500">Unit 3 Lecture Notes & Practice Sheet</div>
                </div>
                <span className="text-[10px] font-medium px-2 py-1 rounded-md bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300">
                  PDF Ready (1.4MB)
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/40 text-[11px] text-blue-800 dark:text-blue-300 flex items-center gap-2">
                <span className="text-base">💡</span>
                <span><strong>Saathi Tip:</strong> Always double check that status is green <em>"Submitted for grading"</em> and not <em>"Draft"</em>.</span>
              </div>
            </div>
          )}

          {/* TAB 2: Online Forms */}
          {activeTab === 'forms' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center text-teal-600 dark:text-teal-400">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-100">National Scholarship Portal (NSP)</div>
                    <div className="text-[10px] text-slate-500">One-Time Registration (OTR) Checklist</div>
                  </div>
                </div>
                <span className="badge-pill bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300">
                  Step 2 of 4
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40">
                  <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Aadhaar Bank NPCI Seeding
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">Active (DBT Verified)</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40">
                  <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Passport Photo Resized
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">38KB JPG (Passes &lt;50KB)</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40">
                  <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    Bonafide Certificate Sign
                  </span>
                  <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">Principal Stamp Needed</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Digital Safety */}
          {activeTab === 'safety' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-900/50 flex items-center justify-center text-rose-600 dark:text-rose-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Live URL & SMS Phishing Detector</div>
                    <div className="text-[10px] text-slate-500">Inspect links before clicking</div>
                  </div>
                </div>
                <span className="badge-pill bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
                  Real-time Scan
                </span>
              </div>

              {/* Scanned Example */}
              <div className="p-3 rounded-xl bg-rose-50/80 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800/60 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-rose-800 dark:text-rose-300">
                  <span className="flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    SUSPICIOUS PHISHING LINK
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-600 text-white font-bold">98% Risk</span>
                </div>
                <div className="font-mono text-[11px] text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-900/80 p-2 rounded border border-rose-200 dark:border-rose-900/50">
                  http://college-feepayment-scholarship.xyz/verify-otp
                </div>
                <p className="text-[10px] text-rose-700 dark:text-rose-400 leading-normal">
                  ⚠️ <strong>Red Flags:</strong> Unofficial domain (.xyz), no SSL padlock, asks for bank OTP. College sites end with <em>.ac.in</em> or <em>.edu.in</em>.
                </p>
              </div>

              <div className="text-center">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Emergency Helpline: <strong>Dial 1930</strong> (Free 24x7)
                </span>
              </div>
            </div>
          )}

          {/* TAB 4: Coding Sandbox */}
          {activeTab === 'coding' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center text-amber-600 dark:text-amber-400">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Zero-Install Python/C Starter</div>
                    <div className="text-[10px] text-slate-500">Runs directly on your smartphone browser</div>
                  </div>
                </div>
                <span className="badge-pill bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                  Python 3.12
                </span>
              </div>

              <div className="rounded-xl bg-slate-900 p-3 font-mono text-[11px] text-slate-300 space-y-1">
                <div className="text-slate-500"># First college coding script</div>
                <div><span className="text-cyan-400">student_name</span> = <span className="text-amber-300">"Amanpreet Singh"</span></div>
                <div><span className="text-purple-400">print</span>(<span className="text-emerald-400">f"Hello, Digital Saathi! Welcome {student_name}."</span>)</div>
                <div className="pt-2 border-t border-slate-800 text-emerald-400 flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3" />
                  <span>Output: Hello, Digital Saathi! Welcome Amanpreet Singh.</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Free platforms: Programiz • Replit • Colab</span>
                <span className="text-brand-600 dark:text-brand-400 font-semibold">100% Free</span>
              </div>
            </div>
          )}
        </div>

        {/* Floating companion badge */}
        <div className="px-5 py-3 bg-gradient-to-r from-brand-50 via-white to-cyan-50 dark:from-navy-900 dark:via-slate-900 dark:to-slate-850 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              DLASC Peer Help Desk: <strong>Online</strong>
            </span>
          </div>
          <span className="text-[11px] font-semibold text-brand-600 dark:text-brand-400">
            Average Response: &lt;24h
          </span>
        </div>
      </div>
    </div>
  );
};
