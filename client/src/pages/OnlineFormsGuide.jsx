import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileCheck2, ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight,
  Image, Sparkles, Sliders, Check, ExternalLink, HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const OnlineFormsGuide = () => {
  // Photo Resizing Simulator state
  const [photoQuality, setPhotoQuality] = useState(60);
  const originalSize = 3450; // 3.45 MB
  const calculatedSize = Math.round((originalSize * (photoQuality / 100)) / 45); // simulated size in KB
  const isPassing = calculatedSize <= 50;

  // Checklist state
  const [checklist, setChecklist] = useState({
    aadhaar: true,
    income: true,
    photo: false,
    signature: false,
    bonafide: false,
  });

  const toggleChecklist = (key) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const completedItems = Object.values(checklist).filter(Boolean).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Page Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300 text-xs font-bold">
          <FileCheck2 className="w-3.5 h-3.5" />
          <span>Student Form Assistance Clinic</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          Online Forms, Scholarships & Fee Payment Assistance
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Avoid paying expensive cyber cafe charges! Learn how to resize passport photos, prepare Aadhaar DBT-seeded accounts for scholarships, and pay fees safely on your own phone.
        </p>
      </div>

      {/* 1. INTERACTIVE PHOTO RESIZER SIMULATOR */}
      <section className="p-6 rounded-3xl glass-card border border-teal-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="space-y-1">
          <span className="badge-pill bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-[10px]">
            Interactive Utility Demo
          </span>
          <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>📷 Passport Photo & Signature Compression Simulator</span>
          </h2>
          <p className="text-xs text-slate-500">
            University exam portals strictly reject photos larger than 50KB. Use the slider below to understand how compression preserves clarity while passing validation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Photo Preview */}
          <div className="md:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="w-36 h-44 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 flex flex-col items-center justify-center p-2 shadow-inner relative overflow-hidden">
              <div className="w-16 h-16 rounded-full bg-slate-300 dark:bg-slate-600 mb-2 flex items-center justify-center text-xl font-bold text-slate-600 dark:text-slate-200">
                👤
              </div>
              <div className="w-24 h-4 bg-slate-200 dark:bg-slate-700 rounded mb-1"></div>
              <div className="w-16 h-3 bg-slate-200 dark:bg-slate-700 rounded"></div>

              {/* Status Badge Over Photo */}
              <div className="absolute bottom-2 inset-x-2 text-center">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  isPassing ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                }`}>
                  {calculatedSize} KB {isPassing ? '✓ (Valid)' : '⚠️ (Too Large)'}
                </span>
              </div>
            </div>

            <div className="text-[11px] text-slate-500 text-center">
              Original Camera Photo: <strong>3.45 MB</strong> (3450 KB)
            </div>
          </div>

          {/* Compression Slider Controls */}
          <div className="md:col-span-7 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-teal-600" /> Compression Quality Level
                </span>
                <span className="font-mono text-teal-600 dark:text-teal-400 font-bold">{photoQuality}%</span>
              </div>

              <input
                type="range"
                min="10"
                max="100"
                value={photoQuality}
                onChange={(e) => setPhotoQuality(Number(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />

              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Aggressive (Low KB)</span>
                <span>Balanced (Optimal)</span>
                <span>Uncompressed (High MB)</span>
              </div>
            </div>

            {/* Validation Outcome Card */}
            <div className={`p-4 rounded-xl border text-xs space-y-1.5 ${
              isPassing
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-300'
            }`}>
              <div className="font-bold flex items-center gap-1.5">
                {isPassing ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Upload Ready! Fits University Limit (&lt;50KB)</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span>File size is {calculatedSize}KB (Exceeds maximum 50KB limit)</span>
                  </>
                )}
              </div>
              <p className="text-[11px] opacity-90 leading-relaxed">
                {isPassing
                  ? 'This file size will upload seamlessly to university exam portals and the National Scholarship Portal.'
                  : 'Drag the slider to the left (below 65%) to compress the image file size below 50KB.'}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
              <span>Recommended free offline tool: <strong>Adobe Scan</strong> or <strong>Photo Resizer App</strong></span>
              <span className="font-semibold text-teal-600">Free & Safe</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCHOLARSHIP READINESS CHECKLIST */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
              National Scholarship Portal (NSP) Document Checklist
            </h2>
            <p className="text-xs text-slate-500">
              Complete these 5 prerequisites before sitting down to submit your application.
            </p>
          </div>
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400">
            {completedItems} of 5 Ready
          </span>
        </div>

        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-3">
          {[
            { key: "aadhaar", title: "Aadhaar NPCI Bank Account Seeding (DBT Enabled)", desc: "Crucial! Scholarship funds are transferred via the NPCI Aadhaar mapper. Check with your bank manager." },
            { key: "income", title: "Current Financial Year Income Certificate (Tehsildar / SDO)", desc: "Must be issued for the current financial year in the name of your parent/guardian." },
            { key: "photo", title: "Passport Photo Resized (&lt;50KB JPG)", desc: "Cropped on a plain white background with formal attire." },
            { key: "signature", title: "Clear Signature Scan (&lt;20KB JPG)", desc: "Sign with a dark blue or black pen on blank unlined white paper." },
            { key: "bonafide", title: "Signed College Bonafide Student Certificate", desc: "Download the template from NSP, print, get signed and stamped by the College Principal." },
          ].map((item) => (
            <label
              key={item.key}
              onClick={() => toggleChecklist(item.key)}
              className="flex items-start gap-3.5 p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 cursor-pointer transition-all"
            >
              <input
                type="checkbox"
                checked={checklist[item.key]}
                onChange={() => {}}
                className="mt-1 w-4 h-4 rounded text-teal-600 focus:ring-teal-500 cursor-pointer"
              />
              <div className="space-y-0.5">
                <div className={`text-xs font-bold ${
                  checklist[item.key] ? 'text-teal-700 dark:text-teal-400' : 'text-slate-800 dark:text-slate-200'
                }`}>
                  {item.title}
                </div>
                <div className="text-[11px] text-slate-500 leading-relaxed">
                  {item.desc}
                </div>
              </div>
            </label>
          ))}
        </div>
      </section>

      {/* 3. STEP-BY-STEP FEE PAYMENT SECURITY */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
          3-Point Safe Fee Payment Protocol
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xl">🔒</div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
              1. Verify Official HTTPS Gateway
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Always pay on secure banking gateways like SBI Collect, BillDesk, or Razorpay. Never pay via UPI QR codes posted in informal student WhatsApp chats.
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xl">⏳</div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
              2. Zero Refresh During Banking
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              While the OTP or bank payment screen is loading, never click the back or refresh button. It triggers double debiting and gateway transaction timeouts.
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xl">🧾</div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
              3. Save 12-Digit UTR Number
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              If your bank account is debited but the college portal says 'Pending', note the 12-digit UTR/Bank Reference ID from your SMS and wait 24-48 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Need Help CTA */}
      <div className="p-6 rounded-3xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
            Need in-person assistance with scholarship filing?
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Our student volunteers run a free weekly NSP clinic in Computer Lab 3.
          </p>
        </div>
        <Link to="/help-desk" className="btn-primary text-xs py-2 px-4 bg-teal-600 hover:bg-teal-700">
          Book Help Desk Slot
        </Link>
      </div>

    </div>
  );
};
