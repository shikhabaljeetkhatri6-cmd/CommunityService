import React, { useState } from 'react';
import {
  Sparkles, FileText, Table, Presentation, Mail,
  FolderOpen, Cloud, Copy, Check, Info, ArrowRight, Lightbulb
} from 'lucide-react';

export const ProductivityTools = () => {
  // Interactive Email Composer demo state
  const [selectedTemplate, setSelectedTemplate] = useState('leave');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailTemplates = {
    leave: {
      title: "Medical / Sick Leave Request",
      subject: "Leave Application: Amanpreet Singh (BCA 1st Year, Roll No. 042)",
      salutation: "Respected Professor Sharma,",
      body: `I am writing to formally request leave of absence from classes for two days, from 26th to 27th October 2026, due to sudden viral illness. My doctor has advised complete medical rest.

I have attached my medical certificate herewith. I will coordinate with my classmates to cover the missed lecture notes and ensure all assignments are submitted promptly.

Thank you very much for your understanding.`,
      signoff: "Sincerely,\nAmanpreet Singh\nRoll No: 2026/BCA/042\nSection A, BCA Department\nContact: 98765-XXXXX",
      attachment: "Medical_Certificate_Amanpreet.pdf",
      whyItWorks: "Clear subject line with roll number, concise respectful explanation, proactive plan to cover missed work."
    },
    query: {
      title: "Query Regarding Assignment Submission",
      subject: "Query: Clarification on Question 4 (Lab Assignment 2) - Amanpreet Singh",
      salutation: "Dear Dr. Verma,",
      body: `I hope you are having a pleasant week.

While working on Question 4 of the Data Structures Lab Assignment 2 (Binary Search Tree Traversal), I encountered a slight ambiguity regarding whether the tree should be balanced using AVL rotation or standard BST insertion.

Could you please clarify this at your convenience, or let me know if I may visit during your office consultation hours on Wednesday?

Thank you for your valuable guidance.`,
      signoff: "Warm regards,\nAmanpreet Singh\nRoll No: 2026/BCA/042\nBCA Semester 1",
      attachment: "Question4_Draft_Code.c",
      whyItWorks: "Specific question reference, polite tone, acknowledges professor's consultation hours."
    },
    recommendation: {
      title: "Letter of Recommendation (LOR) Request",
      subject: "Request for Academic Recommendation Letter - Amanpreet Singh (BCA Batch 2026)",
      salutation: "Respected Dr. Gupta,",
      body: `I am writing to respectfully ask if you would feel comfortable providing a letter of recommendation for my application to the National Student Innovation Fellowship 2027.

Having thoroughly enjoyed your C Programming and Data Structures course (achieving an A+ grade), I believe your insights into my project work on automated student portals would greatly strengthen my application.

I have attached my updated resume and project summary statement for your quick review. The submission deadline is 15th December 2026.

Thank you very much for your time and continued support.`,
      signoff: "Respectfully,\nAmanpreet Singh\nRoll No: 2026/BCA/042\nCollege of Computer Studies",
      attachment: "Resume_Amanpreet_Singh.pdf",
      whyItWorks: "States purpose upfront, mentions past academic achievements under the professor, provides sufficient deadline notice."
    }
  };

  const currentEmail = emailTemplates[selectedTemplate];

  const handleCopyEmail = () => {
    const fullText = `Subject: ${currentEmail.subject}\n\n${currentEmail.salutation}\n\n${currentEmail.body}\n\n${currentEmail.signoff}`;
    navigator.clipboard.writeText(fullText);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-900/50 text-cyan-800 dark:text-cyan-300 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Academic Workplace Skills</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          Productivity Tools & Communication Skills
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          From formatting lab manuals in Google Docs and automating attendance in Sheets to writing professional emails that college professors actually read and reply to.
        </p>
      </div>

      {/* 1. INTERACTIVE EMAIL BUILDER */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Mail className="w-5 h-5 text-brand-600" />
              <span>Interactive Professor Email Composer Demo</span>
            </h2>
            <p className="text-xs text-slate-500">
              Select a scenario to inspect a professionally drafted email template with tips.
            </p>
          </div>

          <div className="flex gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs">
            {Object.keys(emailTemplates).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedTemplate(key)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  selectedTemplate === key
                    ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 font-bold shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {emailTemplates[key].title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Simulated Email Client UI */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
          <div className="px-5 py-3 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
              New Message — {currentEmail.title}
            </span>
            <button
              onClick={handleCopyEmail}
              className="px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 shadow-xs hover:border-brand-400 transition-colors"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedEmail ? 'Copied to Clipboard!' : 'Copy Template'}</span>
            </button>
          </div>

          <div className="p-6 space-y-4 font-sans text-xs sm:text-sm">
            {/* Subject */}
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="font-bold text-slate-400 w-16">Subject:</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {currentEmail.subject}
              </span>
            </div>

            {/* Body */}
            <div className="space-y-3 text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              <div className="font-bold">{currentEmail.salutation}</div>
              <div>{currentEmail.body}</div>
              <div className="pt-2 font-mono text-xs text-slate-600 dark:text-slate-400">
                {currentEmail.signoff}
              </div>
            </div>

            {/* Simulated Attachment */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <span className="text-xs text-slate-400 font-medium">Attachment:</span>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                <FileText className="w-3.5 h-3.5 text-rose-500" />
                <span>{currentEmail.attachment}</span>
              </div>
            </div>

            {/* Why this works card */}
            <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/40 text-xs text-blue-900 dark:text-blue-300 flex items-start gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong>Etiquette Breakdown: </strong>
                <span>{currentEmail.whyItWorks}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE SUITE BREAKDOWN */}
      <section className="space-y-6">
        <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
          Essential Google Workspace & Document Tools
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Google Docs */}
          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                Google Docs (Reports & Labs)
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Cloud-based word processor ideal for college project reports, lab manuals, and live group collaboration.
              </p>
            </div>
            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
              <div>• Automated Table of Contents generation</div>
              <div>• Voice typing in Hindi & English</div>
              <div>• Export directly to formatted PDF</div>
            </div>
          </div>

          {/* Google Sheets */}
          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Table className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                Google Sheets (Formulas & Data)
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Spreadsheet application for tracking semester attendance, survey data, and grade calculations.
              </p>
            </div>
            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
              <div>• =AVERAGE(B2:B20) for percentage marks</div>
              <div>• =COUNTIF(C2:C30, "P") for attendance</div>
              <div>• Conditional formatting for passing marks</div>
            </div>
          </div>

          {/* Google Slides */}
          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Presentation className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                Google Slides (Classroom PPT)
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Build clean, readable slide decks following the 5x5 presentation rule for seminar presentations.
              </p>
            </div>
            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
              <div>• Maximum 5 bullets per slide</div>
              <div>• Consistent 24pt+ fonts for back-row clarity</div>
              <div>• Clean icon diagrams over wall-of-text</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CLOUD BACKUP & PDF BEST PRACTICES */}
      <section className="p-6 rounded-3xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Cloud className="w-5 h-5 text-brand-600" />
          <span>Cloud Storage & Phone Backup Strategy</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-400">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
            <div className="font-bold text-slate-800 dark:text-slate-100">Never Keep Only One Copy</div>
            <p>
              Phones get lost, stolen, or broken before exams. Keep your important notes and lab assignments synced to Google Drive or OneDrive using your college email.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
            <div className="font-bold text-slate-800 dark:text-slate-100">Sharing Permissions Safety</div>
            <p>
              When sharing group assignments, choose 'Viewer' or 'Commenter' unless your partner explicitly needs to write code. Never select 'Anyone with link can edit' for confidential work.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
