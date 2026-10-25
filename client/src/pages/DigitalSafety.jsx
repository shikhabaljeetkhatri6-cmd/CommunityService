import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert, ShieldCheck, AlertTriangle, PhoneCall, Lock,
  CheckCircle2, KeyRound, Eye, EyeOff, Check, X, ArrowRight, HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const DigitalSafety = () => {
  // Password Strength Tester state (purely fictional/client-side demonstration)
  const [testPassword, setTestPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Hygiene Checklist state
  const [checklist, setChecklist] = useState({
    twoFactor: true,
    otpRule: true,
    inspectDomains: true,
    publicLogout: false,
    passphrase: true,
    helplineSaved: false,
  });

  const toggleCheck = (k) => {
    setChecklist(prev => ({ ...prev, [k]: !prev[k] }));
  };

  const checklistCount = Object.values(checklist).filter(Boolean).length;
  const cyberScore = Math.round((checklistCount / 6) * 100);

  // Evaluate password strength
  const hasLength = testPassword.length >= 8;
  const hasUpper = /[A-Z]/.test(testPassword);
  const hasNumber = /[0-9]/.test(testPassword);
  const hasSymbol = /[^A-Za-z0-9]/.test(testPassword);
  const criteriaMet = [hasLength, hasUpper, hasNumber, hasSymbol].filter(Boolean).length;

  let strengthLabel = "Enter a password";
  let strengthColor = "bg-slate-200 dark:bg-slate-700";
  let strengthTextColor = "text-slate-400";

  if (testPassword.length > 0) {
    if (criteriaMet <= 1) {
      strengthLabel = "Very Weak (Easily cracked in seconds)";
      strengthColor = "bg-rose-500";
      strengthTextColor = "text-rose-600";
    } else if (criteriaMet === 2) {
      strengthLabel = "Moderate (Vulnerable to dictionary attacks)";
      strengthColor = "bg-amber-500";
      strengthTextColor = "text-amber-600";
    } else if (criteriaMet === 3) {
      strengthLabel = "Strong (Good college account security)";
      strengthColor = "bg-blue-500";
      strengthTextColor = "text-blue-600";
    } else {
      strengthLabel = "Invulnerable (Excellent multi-factor passphrase)";
      strengthColor = "bg-emerald-500";
      strengthTextColor = "text-emerald-600";
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 text-xs font-bold">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Campus Cyber Awareness & Anti-Fraud Center</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          Digital Safety: Protect Your Money & Identity
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Fraudsters aggressively target first-year and rural college students with fake scholarship messages and OTP scams. Learn the golden rules of cyber survival.
        </p>
      </div>

      {/* EMERGENCY 1930 HELPLINE BANNER */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-900 via-rose-800 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <PhoneCall className="w-5 h-5 text-rose-300 animate-bounce" />
            <h3 className="font-heading font-bold text-lg text-white">
              National Cyber Helpline: Dial 1930 (Toll-Free 24x7)
            </h3>
          </div>
          <p className="text-xs text-rose-200 max-w-xl">
            If you or a classmate accidentally shared an OTP or money was fraudulently debited, dial <strong>1930</strong> within the first 2 hours. Law enforcement can immediately freeze the scammer's bank gateway.
          </p>
        </div>

        <a
          href="https://cybercrime.gov.in"
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2.5 rounded-xl bg-white text-rose-900 hover:bg-rose-50 font-bold text-xs shadow-md transition-all shrink-0"
        >
          Visit cybercrime.gov.in →
        </a>
      </div>

      {/* 1. SAFE VS SUSPICIOUS MESSAGE COMPARISON */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span>⚖️ Spot the Scam: Safe vs Suspicious Message Inspector</span>
        </h2>
        <p className="text-xs text-slate-500">
          Compare realistic student WhatsApp circulars. Notice the language, urgency, and domain extensions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* FAKE SCAM MESSAGE */}
          <div className="p-5 rounded-3xl bg-rose-50/70 dark:bg-rose-950/30 border-2 border-rose-300 dark:border-rose-900/60 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-600 text-white flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> FAKE PHISHING SCAM
              </span>
              <span className="text-xs font-mono text-rose-700 dark:text-rose-400 font-bold">Risk: 99%</span>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/50 space-y-2 text-xs font-sans">
              <div className="font-bold text-slate-900 dark:text-white">
                🚨 URGENT: Semester Fee Approval Pending!
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                "Dear Student, your semester admission will be CANCELLED by 5:00 PM today due to fee mismatch. Click immediately to verify and enter bank OTP to waive late penalty: <u>http://college-fees-portal.xyz/verify-otp</u>"
              </p>
            </div>

            <div className="space-y-1.5 text-xs text-rose-800 dark:text-rose-300 border-t border-rose-200 dark:border-rose-900/40 pt-3">
              <div className="font-bold">❌ Red Flags Identified:</div>
              <div>• Unofficial domain extension (.xyz instead of .edu.in)</div>
              <div>• Artificial panic and urgent threats ("will be CANCELLED by 5 PM")</div>
              <div>• Requests an OTP (Colleges never ask for OTPs to receive fees)</div>
            </div>
          </div>

          {/* AUTHENTIC OFFICIAL MESSAGE */}
          <div className="p-5 rounded-3xl bg-emerald-50/70 dark:bg-emerald-950/30 border-2 border-emerald-300 dark:border-emerald-900/60 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> AUTHENTIC COLLEGE NOTICE
              </span>
              <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-bold">Verified Safe</span>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/50 space-y-2 text-xs font-sans">
              <div className="font-bold text-slate-900 dark:text-white">
                🏛️ Notice: Semester 1 Examination Fee Circular
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                "Students are advised that the official university exam portal is open until 15th November. Please visit your official college student ERP at <u>https://erp.college.ac.in</u> to pay via SBI Collect. For assistance, contact the DLASC Help Desk."
              </p>
            </div>

            <div className="space-y-1.5 text-xs text-emerald-800 dark:text-emerald-300 border-t border-emerald-200 dark:border-emerald-900/40 pt-3">
              <div className="font-bold">✓ Safe Signs:</div>
              <div>• Verified institutional domain (.ac.in with HTTPS SSL padlock)</div>
              <div>• Directs to recognized national bank gateway (SBI Collect)</div>
              <div>• Never asks for personal bank credentials or OTPs</div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. PASSWORD STRENGTH TESTER DEMO */}
      <section className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-amber-500" />
            <span>Interactive Password Strength & Passphrase Checker</span>
          </h2>
          <p className="text-xs text-slate-500">
            Fictional educational tester only. Never type your real bank or college passwords here!
          </p>
        </div>

        <div className="max-w-xl space-y-3">
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={testPassword}
              onChange={(e) => setTestPassword(e.target.value)}
              placeholder="Try typing a test password (e.g. Rahul@2004 vs BlueMangoFlying#92)..."
              className="w-full pl-4 pr-10 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-brand-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Strength Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-500">Password Rating:</span>
              <span className={`font-bold ${strengthTextColor}`}>{strengthLabel}</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${strengthColor}`}
                style={{ width: `${testPassword ? Math.max(15, (criteriaMet / 4) * 100) : 0}%` }}
              ></div>
            </div>
          </div>

          {/* Criteria Checklist */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-2">
            <div className={`flex items-center gap-1.5 ${hasLength ? 'text-emerald-600 font-semibold' : 'text-slate-400'}`}>
              {hasLength ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
              <span>8+ Characters</span>
            </div>
            <div className={`flex items-center gap-1.5 ${hasUpper ? 'text-emerald-600 font-semibold' : 'text-slate-400'}`}>
              {hasUpper ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
              <span>Uppercase Letter</span>
            </div>
            <div className={`flex items-center gap-1.5 ${hasNumber ? 'text-emerald-600 font-semibold' : 'text-slate-400'}`}>
              {hasNumber ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
              <span>Number (0-9)</span>
            </div>
            <div className={`flex items-center gap-1.5 ${hasSymbol ? 'text-emerald-600 font-semibold' : 'text-slate-400'}`}>
              {hasSymbol ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
              <span>Special Symbol (#, $, %)</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STUDENT CYBER HYGIENE SCORE */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
              6-Point Student Cyber Hygiene Score
            </h2>
            <p className="text-xs text-slate-500">
              Check all the safety practices you actively follow on your smartphone and laptop.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Your Cyber Score:</span>
            <span className="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400">
              {cyberScore}%
            </span>
          </div>
        </div>

        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-3">
          {[
            { key: "twoFactor", title: "Two-Factor Authentication (2FA)", desc: "I have 2-Step verification turned ON on my college email and Google account." },
            { key: "otpRule", title: "The Zero-OTP Rule", desc: "I understand that OTPs are ONLY for debiting money. I never share an OTP on call or chat." },
            { key: "inspectDomains", title: "Domain Inspection Habit", desc: "I always inspect the website domain (.edu.in / .gov.in / .ac.in) before entering passwords." },
            { key: "publicLogout", title: "Public Computer Sign-Out", desc: "When using college library computers or cyber cafes, I always click 'Log Out' and close the browser." },
            { key: "passphrase", title: "Unique Passphrases", desc: "I avoid predictable passwords like 'Name@2004' or mobile numbers across my academic portals." },
            { key: "helplineSaved", title: "Helpline 1930 Saved", desc: "I have National Cyber Crime Helpline number 1930 saved in my phone contacts." },
          ].map((item) => (
            <label
              key={item.key}
              onClick={() => toggleCheck(item.key)}
              className="flex items-start gap-3.5 p-3 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 cursor-pointer transition-all"
            >
              <input
                type="checkbox"
                checked={checklist[item.key]}
                onChange={() => {}}
                className="mt-1 w-4 h-4 rounded text-brand-600 focus:ring-brand-500 cursor-pointer"
              />
              <div className="space-y-0.5">
                <div className={`text-xs font-bold ${checklist[item.key] ? 'text-brand-600 dark:text-brand-400' : 'text-slate-800 dark:text-slate-200'}`}>
                  {item.title}
                </div>
                <div className="text-[11px] text-slate-500">
                  {item.desc}
                </div>
              </div>
            </label>
          ))}
        </div>
      </section>

      {/* Cyber Safety Quiz Link CTA */}
      <div className="p-6 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-bold text-base text-white">
            Ready to test your fraud detection skills?
          </h3>
          <p className="text-xs text-slate-300">
            Take our scenario-based Digital Safety Quiz and earn the Cyber Defender Badge.
          </p>
        </div>
        <Link to="/quizzes" className="btn-primary text-xs py-2 px-4 bg-rose-600 hover:bg-rose-700">
          Take Cyber Safety Quiz →
        </Link>
      </div>

    </div>
  );
};
