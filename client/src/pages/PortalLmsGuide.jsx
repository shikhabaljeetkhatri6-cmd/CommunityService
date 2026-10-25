import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Layers, Lock, CheckCircle2, AlertTriangle, ArrowRight,
  UploadCloud, FileText, Download, HelpCircle, Check, Eye
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const PortalLmsGuide = () => {
  // Interactive Simulator state
  const [activeTab, setActiveTab] = useState('courses');
  const [assignmentSubmitted, setAssignmentSubmitted] = useState(false);
  const [fileUploaded, setFileUploaded] = useState(false);
  const [selectedFile, setSelectedFile] = useState('042_BCA_Assignment2_DataStructures.pdf');

  const handleSimulateSubmit = () => {
    if (!fileUploaded) {
      alert("Please upload/select a file first!");
      return;
    }
    setAssignmentSubmitted(true);
    confetti({ particleCount: 40, spread: 60 });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold">
          <Layers className="w-3.5 h-3.5" />
          <span>Interactive Student Cell Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          College Portal & Learning Management System (LMS)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          The LMS (such as Moodle, Canvas, or custom College ERP) is your digital classroom for syllabus, lecture notes, attendance, internal test marks, and assignment submissions.
        </p>
      </div>

      {/* INTERACTIVE LMS SIMULATOR */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>🖥️ Practice Sandbox: Simulated College LMS</span>
            </h2>
            <p className="text-xs text-slate-500">
              Try out real actions safely before doing them on your actual college portal.
            </p>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            Interactive Simulator Mode
          </span>
        </div>

        {/* Browser Window Frame */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
          
          {/* Top Browser Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-400"></span>
              <span className="w-3 h-3 rounded-full bg-amber-400"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
              <div className="ml-2 flex items-center gap-1.5 px-3 py-1 rounded-md bg-white dark:bg-slate-900 text-xs font-mono text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                <Lock className="w-3 h-3 text-emerald-500" />
                <span>https://lms.college.edu.in/my-dashboard</span>
              </div>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Logged in: <strong className="text-slate-700 dark:text-slate-200">Amanpreet Singh (2026/BCA/042)</strong>
            </div>
          </div>

          {/* Simulator Navigation Tabs */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2 gap-2 text-xs">
            <button
              onClick={() => setActiveTab('courses')}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${
                activeTab === 'courses'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              1. Enrolled Courses & Notes
            </button>
            <button
              onClick={() => setActiveTab('assignment')}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${
                activeTab === 'assignment'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              2. Assignment Submission Lab
            </button>
            <button
              onClick={() => setActiveTab('attendance')}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${
                activeTab === 'attendance'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              3. Attendance & Internal Marks
            </button>
          </div>

          {/* Simulator Content Body */}
          <div className="p-6">
            
            {/* TAB 1: Enrolled Courses */}
            {activeTab === 'courses' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-bold text-base text-slate-800 dark:text-slate-100">
                    Semester 1: Course Materials & Lecture PDFs
                  </h3>
                  <span className="text-xs text-slate-500">Academic Year 2026-27</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Subject 1 */}
                  <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-600 dark:text-brand-400">BCA-101</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 font-semibold">Active</span>
                    </div>
                    <div className="font-bold text-sm text-slate-800 dark:text-slate-100">Programming in C & Data Structures</div>
                    <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
                      <a href="#download" onClick={(e) => { e.preventDefault(); alert("Demo download: Unit 1_Pointers_Notes.pdf downloaded!"); }} className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:text-brand-600 border border-slate-200 dark:border-slate-800">
                        <span className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-rose-500" /> Unit 1: Pointers & Memory (PDF)</span>
                        <Download className="w-3.5 h-3.5" />
                      </a>
                      <a href="#download" onClick={(e) => { e.preventDefault(); alert("Demo download: Lab_Manual_2026.pdf downloaded!"); }} className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:text-brand-600 border border-slate-200 dark:border-slate-800">
                        <span className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-blue-500" /> C Lab Manual Exercises (PDF)</span>
                        <Download className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Subject 2 */}
                  <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-600 dark:text-brand-400">BCA-102</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 font-semibold">Active</span>
                    </div>
                    <div className="font-bold text-sm text-slate-800 dark:text-slate-100">Discrete Mathematics & Graph Theory</div>
                    <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
                      <a href="#download" onClick={(e) => { e.preventDefault(); alert("Demo download: Unit_3_Set_Theory.pdf downloaded!"); }} className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:text-brand-600 border border-slate-200 dark:border-slate-800">
                        <span className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-purple-500" /> Unit 3: Set Theory & Relations</span>
                        <Download className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Assignment Submission Lab */}
            {activeTab === 'assignment' && (
              <div className="space-y-6 animate-fade-in">
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1 text-amber-900 dark:text-amber-300">
                    <div className="font-bold">Crucial LMS Submission Rule:</div>
                    <p>
                      Never leave an assignment in <strong>"Draft (Not Submitted)"</strong> status. Many students mistakenly stop after uploading the file without clicking "Submit for Grading".
                    </p>
                  </div>
                </div>

                {/* Submission Status Box */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
                    <span className="text-xs font-semibold text-slate-500">Submission status</span>
                    {assignmentSubmitted ? (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Submitted for grading ✓
                      </span>
                    ) : fileUploaded ? (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-white flex items-center gap-1 animate-pulse">
                        <AlertTriangle className="w-3.5 h-3.5" /> Draft (Not Submitted yet!)
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                        No attempt
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-500">Grading status:</span>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">Not graded</div>
                    </div>
                    <div>
                      <span className="text-slate-500">Due date:</span>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">Friday, 5:00 PM IST</div>
                    </div>
                  </div>

                  {/* File Upload Simulator Dropzone */}
                  {!assignmentSubmitted && (
                    <div className="p-6 rounded-2xl border-2 border-dashed border-brand-300 dark:border-brand-700 bg-white dark:bg-slate-900 text-center space-y-3">
                      <UploadCloud className="w-8 h-8 text-brand-600 mx-auto" />
                      <div>
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                          {fileUploaded ? selectedFile : "Drag & Drop your assignment PDF here"}
                        </div>
                        <div className="text-[11px] text-slate-400">Accepted formats: .pdf (Maximum 10MB)</div>
                      </div>

                      {!fileUploaded ? (
                        <button
                          onClick={() => setFileUploaded(true)}
                          className="btn-secondary text-xs py-1.5 px-3"
                        >
                          Select Demo File ({selectedFile})
                        </button>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-emerald-600 font-semibold">
                          <Check className="w-4 h-4" /> Ready to finalize
                        </div>
                      )}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2 flex justify-end gap-2">
                    {assignmentSubmitted ? (
                      <button
                        onClick={() => { setAssignmentSubmitted(false); setFileUploaded(false); }}
                        className="btn-secondary text-xs py-2 px-4"
                      >
                        Reset Demo
                      </button>
                    ) : (
                      <button
                        onClick={handleSimulateSubmit}
                        disabled={!fileUploaded}
                        className="btn-primary text-xs py-2.5 px-5 disabled:opacity-50"
                      >
                        Click "Submit for Grading" →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Attendance & Marks */}
            {activeTab === 'attendance' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-bold text-base text-slate-800 dark:text-slate-100">
                    Live Attendance Tracker
                  </h3>
                  <span className="text-xs font-semibold text-emerald-600">College Requirement: Minimum 75%</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-100">Programming in C</span>
                      <span className="font-bold text-emerald-600">88% (Eligible)</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: '88%' }}></div>
                    </div>
                    <div className="text-[11px] text-slate-500">22 of 25 lectures attended</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-100">Discrete Mathematics</span>
                      <span className="font-bold text-amber-500">76% (Near Threshold)</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: '76%' }}></div>
                    </div>
                    <div className="text-[11px] text-slate-500">19 of 25 lectures attended</div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED LMS QUESTIONS */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
          Frequently Faced LMS Issues & Quick Solutions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
              ❓ "My password shows invalid even though it is correct"
            </h4>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Check Caps Lock and ensure no extra space was copied at the end of your email address. If locked out after 5 failed attempts, request a reset password link or visit our Help Desk.
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
              ❓ "File upload fails with 'Maximum upload size exceeded'"
            </h4>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Most college LMS servers cap individual uploads at 5MB or 10MB. Use a free PDF compressor to reduce image resolution without losing text sharpness.
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
              ❓ "My enrolled course list is completely blank"
            </h4>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              First-year batch synchronizations occur weekly. Check if your college fee installment receipt was cleared by the accounts office, then submit a DLASC ticket.
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
              ❓ "How to verify that my professor received my submission?"
            </h4>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Always inspect the green "Submitted for grading" label and save a screenshot of the submission confirmation timestamp on your phone.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <div className="p-6 rounded-3xl bg-brand-50 dark:bg-navy-900 border border-brand-200 dark:border-brand-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
            Need hands-on help setting up your LMS?
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Attend our weekly LMS Basics Workshop or connect with a DLASC student mentor.
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/workshops" className="btn-primary text-xs py-2 px-4">
            Register for LMS Workshop
          </Link>
          <Link to="/help-desk" className="btn-secondary text-xs py-2 px-4">
            Ask Volunteer
          </Link>
        </div>
      </div>

    </div>
  );
};
