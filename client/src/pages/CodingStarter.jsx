import React, { useState } from 'react';
import {
  Terminal, Code, Play, Copy, Check, ExternalLink,
  AlertCircle, HelpCircle, Laptop, GitBranch, Github, CheckCircle2
} from 'lucide-react';

export const CodingStarter = () => {
  const [activeLang, setActiveLang] = useState('python');
  const [isRunning, setIsRunning] = useState(false);
  const [runOutput, setRunOutput] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeErrorTab, setActiveErrorTab] = useState('semicolon');

  const codeSnippets = {
    python: {
      name: "Python 3",
      ext: ".py",
      code: `# Digital Saathi: Your First Python Script
def greet_student(name, roll_no):
    print(f"👋 Welcome to College Coding, {name}!")
    print(f"📋 Your Student Roll No: {roll_no}")
    print("✨ Tip: You can run this code in any phone browser.")

# Call the function
greet_student("Amanpreet Singh", "2026/BCA/042")`,
      output: `👋 Welcome to College Coding, Amanpreet Singh!
📋 Your Student Roll No: 2026/BCA/042
✨ Tip: You can run this code in any phone browser.
[Process completed in 0.04s]`
    },
    c: {
      name: "C Language",
      ext: ".c",
      code: `// Digital Saathi: Your First C Program
#include <stdio.h>

int main() {
    char name[] = "Amanpreet Singh";
    int semester = 1;

    printf("🎓 Hello %s! Welcome to Semester %d\\n", name, semester);
    printf("🚀 C is the foundation of computer science.\\n");

    return 0;
}`,
      output: `🎓 Hello Amanpreet Singh! Welcome to Semester 1
🚀 C is the foundation of computer science.
[Compilation successful. Return code 0]`
    }
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setRunOutput(null);
    setTimeout(() => {
      setIsRunning(false);
      setRunOutput(codeSnippets[activeLang].output);
    }, 600);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeLang].code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const commonErrors = {
    semicolon: {
      title: "Missing Semicolon (C / C++ / Java)",
      codeSnippet: `printf("Enter two numbers")  // ❌ Missing ';' here
scanf("%d %d", &a, &b);`,
      errorMsg: `error: expected ';' before 'scanf'`,
      fix: `In C, C++, and Java, almost every statement must end with a semicolon (;). Think of it like a full stop at the end of a sentence.`
    },
    indentation: {
      title: "IndentationError (Python)",
      codeSnippet: `if marks >= 40:
print("Passed")  // ❌ Not indented inside if`,
      errorMsg: `IndentationError: expected an indented block after 'if' statement on line 1`,
      fix: `Python does not use curly brackets {}. Instead, it uses indentation (usually 4 spaces or 1 Tab key). Always indent the code that belongs inside if/else, loops, or functions.`
    },
    colab: {
      title: "NameError / Variable Not Defined",
      codeSnippet: `total = math_score + physics_score
# ❌ But physics_score was never initialized!`,
      errorMsg: `NameError: name 'physics_score' is not defined`,
      fix: `Computers can only calculate variables that have already been created above that line. Check your spelling (e.g. physics_score vs Physics_Score) as variable names are case-sensitive.`
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 text-xs font-bold">
          <Terminal className="w-3.5 h-3.5" />
          <span>Zero-to-Hero Programming Portal</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          Coding Starter: Build Your Tech Foundation
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          No expensive laptop required! Practice coding directly in your smartphone browser, learn to fix beginner syntax errors, and publish your first projects on GitHub.
        </p>
      </div>

      {/* 1. RUNNABLE INTERACTIVE CODE RUNNER */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Code className="w-5 h-5 text-amber-500" />
              <span>Interactive Code Sandbox & Runner</span>
            </h2>
            <p className="text-xs text-slate-500">
              Test running your first computer program directly in this simulated browser sandbox.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs">
              <button
                onClick={() => { setActiveLang('python'); setRunOutput(null); }}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  activeLang === 'python'
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                Python
              </button>
              <button
                onClick={() => { setActiveLang('c'); setRunOutput(null); }}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  activeLang === 'c'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                C Language
              </button>
            </div>

            <button
              onClick={handleCopy}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs flex items-center gap-1 shadow-xs hover:border-brand-400"
              title="Copy code"
            >
              {copiedCode ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">{copiedCode ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Code Window */}
        <div className="rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm">
          
          {/* Editor Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span className="ml-2 text-slate-400 text-xs">
                main{codeSnippets[activeLang].ext}
              </span>
            </div>

            <button
              onClick={handleRunCode}
              disabled={isRunning}
              className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-sans text-xs font-bold flex items-center gap-1.5 shadow-md transition-all active:scale-95 disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>{isRunning ? 'Compiling & Running...' : 'Run Program'}</span>
            </button>
          </div>

          {/* Editor Code Body */}
          <div className="p-5 text-slate-300 overflow-x-auto whitespace-pre leading-relaxed">
            {codeSnippets[activeLang].code}
          </div>

          {/* Terminal Console Output */}
          <div className="border-t border-slate-800 bg-black/80 p-4 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5" /> Output Console
              </span>
              <span>Virtual Sandboxed Runtime</span>
            </div>

            {runOutput ? (
              <div className="text-emerald-400 whitespace-pre font-mono text-xs animate-fade-in leading-relaxed">
                {runOutput}
              </div>
            ) : (
              <div className="text-slate-600 italic text-xs">
                Click "Run Program" above to compile and execute this code.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. FREE ZERO-LAPTOP ONLINE COMPILERS */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span>📱 No Laptop? Code On Any Smartphone</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-3">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
              Fastest for Lab Practice
            </span>
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
              Programiz Online Compiler
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              No login or account required. Opens in 2 seconds on mobile Chrome and runs C, C++, Python, and Java instantly.
            </p>
            <a
              href="https://www.programiz.com/c-programming/online-compiler"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 pt-2"
            >
              Open Programiz Compiler <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-3">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
              Full Cloud Computer
            </span>
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
              Replit Cloud Workspace
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Build full multi-file projects, websites, and collaborate live with college classmates directly inside your browser.
            </p>
            <a
              href="https://replit.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 pt-2"
            >
              Open Replit <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 space-y-3">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300">
              AI & Data Science
            </span>
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
              Google Colab
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Free cloud access to powerful Google computers (GPUs) with your college Gmail. Ideal for Python machine learning and math plotting.
            </p>
            <a
              href="https://colab.research.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 pt-2"
            >
              Open Google Colab <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. COMMON BEGINNER ERRORS TROUBLESHOOTER */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-500" />
              <span>Beginner Syntax Errors & How to Fix Them</span>
            </h2>
            <p className="text-xs text-slate-500">
              Don't panic when red error text appears! Learn to read the line numbers.
            </p>
          </div>

          <div className="flex gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs">
            <button
              onClick={() => setActiveErrorTab('semicolon')}
              className={`px-3 py-1 rounded-lg font-medium ${
                activeErrorTab === 'semicolon' ? 'bg-white dark:bg-slate-900 font-bold shadow-xs text-rose-600' : 'text-slate-500'
              }`}
            >
              C Semicolon
            </button>
            <button
              onClick={() => setActiveErrorTab('indentation')}
              className={`px-3 py-1 rounded-lg font-medium ${
                activeErrorTab === 'indentation' ? 'bg-white dark:bg-slate-900 font-bold shadow-xs text-rose-600' : 'text-slate-500'
              }`}
            >
              Python Indent
            </button>
            <button
              onClick={() => setActiveErrorTab('colab')}
              className={`px-3 py-1 rounded-lg font-medium ${
                activeErrorTab === 'colab' ? 'bg-white dark:bg-slate-900 font-bold shadow-xs text-rose-600' : 'text-slate-500'
              }`}
            >
              NameError
            </button>
          </div>
        </div>

        <div className="p-6 rounded-3xl glass-card border border-rose-200 dark:border-slate-800 space-y-4">
          <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
            {commonErrors[activeErrorTab].title}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-slate-950 text-slate-300 space-y-2">
              <span className="text-[10px] text-slate-500 uppercase">Broken Code Example</span>
              <div className="text-rose-400 whitespace-pre">{commonErrors[activeErrorTab].codeSnippet}</div>
            </div>

            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-900/50 text-rose-300 space-y-2">
              <span className="text-[10px] text-rose-400 uppercase font-bold">Compiler Error Message</span>
              <div className="whitespace-pre">{commonErrors[activeErrorTab].errorMsg}</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 text-xs text-emerald-900 dark:text-emerald-300 flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-emerald-700 dark:text-emerald-400 mb-0.5">The Solution:</div>
              <p className="leading-relaxed">{commonErrors[activeErrorTab].fix}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GIT & GITHUB 4-STEP CHEAT SHEET */}
      <section className="p-6 rounded-3xl bg-slate-900 text-white space-y-4">
        <div className="flex items-center gap-2">
          <Github className="w-6 h-6 text-white" />
          <h2 className="font-heading font-bold text-lg text-white">
            The 4 Essential Git Commands for College Portfolios
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
            <div className="text-cyan-400 font-bold">1. git init</div>
            <div className="text-slate-400 text-[11px] font-sans">Initializes a new Git checkpoint repository in your folder.</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
            <div className="text-cyan-400 font-bold">2. git add .</div>
            <div className="text-slate-400 text-[11px] font-sans">Stages all modified and new files ready for committing.</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
            <div className="text-cyan-400 font-bold">3. git commit -m "msg"</div>
            <div className="text-slate-400 text-[11px] font-sans">Saves a permanent snapshot with your descriptive message.</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
            <div className="text-cyan-400 font-bold">4. git push origin main</div>
            <div className="text-slate-400 text-[11px] font-sans">Uploads your project to GitHub for recruiters to view.</div>
          </div>
        </div>
      </section>

    </div>
  );
};
