export const quizCategories = [
  {
    id: "portal-lms",
    name: "Portal & LMS",
    title: "College Portal & LMS Essentials",
    description: "Test your confidence in logging in, navigating course units, downloading lecture notes, and submitting assignments without late penalties.",
    icon: "LayoutDashboard",
    badge: "LMS Pro",
    badgeIcon: "Award",
    color: "from-blue-600 to-indigo-600",
    questions: [
      {
        id: "lms-q1",
        question: "When logging in to your college LMS for the very first time using an administrator-assigned password, what should you do first?",
        options: [
          "Share the credentials with classmates to see if they have the same one",
          "Immediately change it to a strong, private password known only to you",
          "Never log out of your browser so you don't forget it",
          "Write the password on your college ID card"
        ],
        correct: 1,
        explanation: "Default or administrator-assigned passwords are easily guessed. Changing to a private password secures your personal academic records and internal test marks."
      },
      {
        id: "lms-q2",
        question: "What does the status 'Draft (Not Submitted)' mean on an online assignment submission portal like Moodle?",
        options: [
          "The professor has already graded your work",
          "The file is saved in the portal system but has NOT been officially submitted for grading",
          "The submission was automatically rejected by the server",
          "The assignment was sent to the university registrar"
        ],
        correct: 1,
        explanation: "Draft status means your file is uploaded as a draft only. You must click 'Submit for grading' or 'Save changes' to finalize the submission."
      },
      {
        id: "lms-q3",
        question: "Why should students submit assignments in PDF format rather than raw Word (.docx) or image (.jpg) files?",
        options: [
          "PDF files make the internet faster",
          "PDF preserves exact fonts, formulas, and layouts across all operating systems and mobile devices",
          "LMS servers crash when opening Word files",
          "PDF automatically removes spelling errors"
        ],
        correct: 1,
        explanation: "PDF (Portable Document Format) ensures professors see the identical layout, margins, and equations regardless of what software they use."
      },
      {
        id: "lms-q4",
        question: "Which of the following is the most professional filename for submitting an assignment?",
        options: [
          "assignment_final_final_new.pdf",
          "doc_2026_09.pdf",
          "042_BCA_DataStructures_Assignment1.pdf",
          "my_homework.pdf"
        ],
        correct: 2,
        explanation: "Including your Roll Number, Course, Subject, and Assignment number makes it easy for the teacher to identify and grade your submission."
      },
      {
        id: "lms-q5",
        question: "If a required subject is missing from your 'My Enrolled Courses' list on the LMS, what is the best immediate action?",
        options: [
          "Ignore it until final exam week",
          "Create a fake subject page",
          "Report the missing course to the DLASC student help desk or your academic department mentor",
          "Stop attending lectures"
        ],
        correct: 2,
        explanation: "Administrative batch synchronization errors happen often in the first semester. Prompt reporting ensures you don't miss attendance or assignment deadlines."
      }
    ]
  },
  {
    id: "online-forms",
    name: "Online Forms",
    title: "Exam & Scholarship Forms Assistance",
    description: "Evaluate your ability to fill university exam portals, apply for government scholarships (NSP), and handle online fee transactions safely.",
    icon: "FileCheck2",
    badge: "Form Master",
    badgeIcon: "CheckCircle",
    color: "from-teal-600 to-emerald-600",
    questions: [
      {
        id: "forms-q1",
        question: "What does 'DBT' and 'NPCI Aadhaar Seeding' mean in the context of government college scholarships?",
        options: [
          "It is a social media account requirement",
          "Direct Benefit Transfer requires your bank account to be linked to Aadhaar on the NPCI mapper to receive scholarship funds directly",
          "It stands for Digital Book Translation",
          "It gives students free bus passes"
        ],
        correct: 1,
        explanation: "DBT (Direct Benefit Transfer) sends government scholarship funds directly to your Aadhaar-seeded bank account via NPCI."
      },
      {
        id: "forms-q2",
        question: "When an online form asks for a passport photo under 50KB in JPG format, and your phone camera photo is 4MB, what should you do?",
        options: [
          "Rename the extension from .jpg to .pdf without resizing",
          "Use an image compressor or resizing tool to reduce resolution and file size below 50KB",
          "Take a screenshot of a screenshot repeatedly",
          "Give up on the application"
        ],
        correct: 1,
        explanation: "Portals reject files that exceed maximum file size limits; compressing the image neatly retains clarity while passing portal validation."
      },
      {
        id: "forms-q3",
        question: "While paying your college semester fees, your screen shows 'Processing Bank Transaction'. What must you NEVER do?",
        options: [
          "Wait patiently for 60 seconds",
          "Keep your phone screen on",
          "Press the browser 'Back' or 'Refresh' button",
          "Check the secure HTTPS URL in the address bar"
        ],
        correct: 2,
        explanation: "Refreshing or pressing back during active banking gateway handshakes frequently causes duplicate debits or transaction timeout errors."
      },
      {
        id: "forms-q4",
        question: "What should you do immediately after completing an online exam registration form submission?",
        options: [
          "Close the tab and clear your browsing history immediately",
          "Download and save the PDF confirmation acknowledgment and fee receipt with the Transaction Reference ID",
          "Assume the college will mail a postcard to your village",
          "Delete the payment SMS from your bank"
        ],
        correct: 1,
        explanation: "The confirmation slip and Transaction Reference ID are your official legal proof of registration in case of any admit card issue."
      },
      {
        id: "forms-q5",
        question: "If ₹3,500 is debited from your bank account but the college portal still shows 'Fee Payment Pending', what is the recommended protocol?",
        options: [
          "Immediately make 3 more payments in anger",
          "Wait 24 to 48 hours for automated banking reconciliation, note down the UTR number, and submit a ticket if unresolved",
          "Block your debit card forever",
          "Post rumors on Instagram"
        ],
        correct: 1,
        explanation: "Most Indian payment gateways automatically reconcile unsettled balances within 24-48 business hours; keeping the UTR number helps support verify the settlement."
      }
    ]
  },
  {
    id: "digital-library",
    name: "Digital Library",
    title: "Digital Library & OER Navigator",
    description: "Assess your research discovery skills across National Digital Library of India (NDLI), DELNET, SWAYAM, and Open Access journals.",
    icon: "BookOpenCheck",
    badge: "Research Scholar",
    badgeIcon: "BookmarkCheck",
    color: "from-indigo-600 to-purple-600",
    questions: [
      {
        id: "lib-q1",
        question: "What is the National Digital Library of India (NDLI), developed by IIT Kharagpur?",
        options: [
          "A paid video gaming streaming platform",
          "A nationwide virtual repository of over 70 million learning resources accessible free to all Indian students",
          "A private book retail store like Amazon",
          "A social networking app"
        ],
        correct: 1,
        explanation: "NDLI is an initiative of the Ministry of Education under NMEICT, housing educational resources in multiple Indian languages."
      },
      {
        id: "lib-q2",
        question: "How can a college student legally access books from other university libraries across India through DELNET?",
        options: [
          "By hacking into university computer servers",
          "Through the DELNET Inter-Library Loan (ILL) service available via their college librarian",
          "By visiting every college campus in person",
          "By paying ₹10,000 to an agent"
        ],
        correct: 1,
        explanation: "DELNET provides inter-library loan facilities where institutional member libraries borrow books and article reprints for their students."
      },
      {
        id: "lib-q3",
        question: "Which platform allows college students to take online courses from IIT and Central University faculty and transfer academic credits under UGC regulations?",
        options: [
          "SWAYAM",
          "Spotify",
          "Snapchat",
          "Reddit"
        ],
        correct: 0,
        explanation: "SWAYAM courses are recognized by UGC for academic credit transfer into undergraduate degree programs."
      },
      {
        id: "lib-q4",
        question: "What does 'Open Access' (such as DOAJ or Open Textbook Library) mean for student researchers?",
        options: [
          "Content that can only be unlocked with expensive international credit cards",
          "Peer-reviewed academic research and textbooks that are legally free to read, download, and cite without subscription paywalls",
          "Unverified Wikipedia articles written anonymously",
          "Expired copyright novels from the 1800s only"
        ],
        correct: 1,
        explanation: "Open Access ensures research funded by public or philanthropic institutions is accessible to all students without financial barriers."
      },
      {
        id: "lib-q5",
        question: "What is Shodhganga used for in Indian higher education?",
        options: [
          "Downloading Bollywood ringtones",
          "Accessing a searchable digital repository of authentic master's and PhD theses from Indian universities",
          "Applying for passport appointments",
          "Checking train live running status"
        ],
        correct: 1,
        explanation: "Shodhganga is INFLIBNET's national repository of Indian electronic theses and dissertations, ideal for project literature reviews."
      }
    ]
  },
  {
    id: "productivity",
    name: "Productivity Tools",
    title: "Productivity & Professional Communication",
    description: "Measure your skills in Google Docs formatting, Sheets calculation formulas, slide design rules, and professional professor email etiquette.",
    icon: "FileSpreadsheet",
    badge: "Office Wizard",
    badgeIcon: "Sparkles",
    color: "from-cyan-600 to-blue-600",
    questions: [
      {
        id: "prod-q1",
        question: "In Google Sheets, which formula calculates the average marks of students listed in cells B2 to B25?",
        options: [
          "=TOTAL(B2:B25)",
          "=AVERAGE(B2:B25)",
          "=MEAN_VALUE(B2:B25)",
          "=CALC(B2-B25)"
        ],
        correct: 1,
        explanation: "=AVERAGE(range) calculates the arithmetic mean of numeric cells in a spreadsheet."
      },
      {
        id: "prod-q2",
        question: "When sending an academic leave application email to your college Head of Department (HOD), which subject line is appropriate?",
        options: [
          "hi sir i cannot come today",
          "Urgent Leave Application - Amanpreet Singh (BCA Sem 1, Roll No 042)",
          "PLEASE READ THIS QUICKLY",
          "[Blank Subject]"
        ],
        correct: 1,
        explanation: "A professional subject line mentions the clear purpose, your full name, class, and roll number so the HOD can identify you instantly."
      },
      {
        id: "prod-q3",
        question: "What is the recommended rule of thumb for classroom presentation slides in Google Slides or PowerPoint?",
        options: [
          "Paste entire textbook paragraphs in 8pt font",
          "Keep maximum 5-6 concise bullet points per slide with readable font size (24pt+) and relevant visual diagrams",
          "Use 15 different blinking animated text effects",
          "Never use titles or slide numbers"
        ],
        correct: 1,
        explanation: "Slides are meant to guide your speech visually; keeping 5-6 concise points ensures students and professors in the last row can read clearly."
      },
      {
        id: "prod-q4",
        question: "When sharing a group project report on Google Drive with classmates, what permission should you give if they only need to review without altering your text?",
        options: [
          "Editor",
          "Viewer or Commenter",
          "Owner",
          "Public domain transfer"
        ],
        correct: 1,
        explanation: "'Commenter' or 'Viewer' permission allows peers to read and suggest comments without accidentally deleting or overwriting your drafted chapters."
      },
      {
        id: "prod-q5",
        question: "Why should you always create automated Heading styles (Heading 1, Heading 2) in long academic reports in Google Docs?",
        options: [
          "It forces the printer to use more colored ink",
          "It allows Google Docs to automatically generate and update an accurate Table of Contents with clickable page numbers",
          "It converts the document into a video game",
          "It disables spell-check"
        ],
        correct: 1,
        explanation: "Semantic headings structure your document logically and enable instant automated Table of Contents generation."
      }
    ]
  },
  {
    id: "coding",
    name: "Coding Basics",
    title: "Coding Starter & Development Tools",
    description: "Check your understanding of code editors, browser-based sandboxes, Git version control, and debugging beginner syntax errors.",
    icon: "Code",
    badge: "Code Pioneer",
    badgeIcon: "Terminal",
    color: "from-amber-600 to-orange-600",
    questions: [
      {
        id: "code-q1",
        question: "If a first-year student does not have a laptop at home, how can they practice programming languages like C, C++, or Python?",
        options: [
          "They cannot code until they purchase a gaming PC",
          "They can use free online browser compilers like Programiz, Replit, or Google Colab on their smartphone",
          "They must write code exclusively with pen and paper without ever testing it",
          "Coding is only allowed on university supercomputers"
        ],
        correct: 1,
        explanation: "Cloud compilers run fully inside modern smartphone browsers, allowing any student with internet access to write and run code."
      },
      {
        id: "code-q2",
        question: "What is the purpose of Git and GitHub in software development and college projects?",
        options: [
          "To chat with friends about video games",
          "Git tracks changes in your code history (version control), and GitHub hosts your code online to collaborate and showcase your portfolio to employers",
          "To clean dust from computer monitors",
          "It is an antivirus software"
        ],
        correct: 1,
        explanation: "Git manages version checkpoints, while GitHub acts as a cloud repository and public portfolio for student developers."
      },
      {
        id: "code-q3",
        question: "In C or Java programming, what does a 'Syntax Error' typically indicate?",
        options: [
          "Your computer has run out of battery",
          "The code violates the grammatical rules of the language (e.g., a missing semicolon or unmatched bracket)",
          "The internet connection is disconnected",
          "The CPU is overheating"
        ],
        correct: 1,
        explanation: "Syntax errors occur when the programmer breaks the formal grammatical rules of the programming language, caught before compilation."
      },
      {
        id: "code-q4",
        question: "Which of the following commands stages all modified files in your local Git repository ready for committing?",
        options: [
          "git cancel all",
          "git add .",
          "git delete files",
          "git upload now"
        ],
        correct: 1,
        explanation: "'git add .' tells Git to include all new and updated files in the staging area for the next commit snapshot."
      },
      {
        id: "code-q5",
        question: "What is the primary advantage of Visual Studio Code (VS Code) for student programmers?",
        options: [
          "It is completely free, lightweight, cross-platform, and supports extensions for almost every programming language",
          "It automatically writes your entire exam paper for you",
          "It only works on Windows 98",
          "It costs $500 per month"
        ],
        correct: 0,
        explanation: "VS Code is open, extensible, and supported by a huge global developer community, making it the industry standard editor."
      }
    ]
  },
  {
    id: "safety",
    name: "Digital Safety",
    title: "Cyber Safety & Anti-Fraud Awareness",
    description: "Crucial survival skills: detecting phishing links, stopping OTP fraud, protecting college passwords, and emergency response.",
    icon: "ShieldAlert",
    badge: "Cyber Defender",
    badgeIcon: "ShieldCheck",
    color: "from-rose-600 to-red-600",
    questions: [
      {
        id: "safe-q1",
        question: "You receive an SMS: 'URGENT: Your college scholarship of ₹25,000 has been credited. Click bit.ly/scholarship-claim-now to enter OTP and approve.' What should you do?",
        options: [
          "Click the link immediately and type your bank OTP",
          "Recognize this as a classic phishing scam. Government/banks never ask for an OTP to credit money; delete the message and report it",
          "Forward the link to all your college WhatsApp groups",
          "Call the unknown number and share your ATM PIN"
        ],
        correct: 1,
        explanation: "OTPs are ONLY required to DEBIT money from your account, never to receive money. Shortened links (like bit.ly) are common phishing traps."
      },
      {
        id: "safe-q2",
        question: "Which of the following websites is the authentic Government of India portal for student scholarships?",
        options: [
          "scholarship-free-money-approval.xyz",
          "scholarships.gov.in (Official .gov.in domain)",
          "national-scholarship-login.online",
          "nsp-portal-claim.top"
        ],
        correct: 1,
        explanation: "Official Indian government portals strictly end in '.gov.in' or '.nic.in'. Top-level domains like .xyz, .top, or .online are often fraudulent."
      },
      {
        id: "safe-q3",
        question: "What is the recommended emergency helpline number in India to report online financial cyber fraud within the first 24 hours?",
        options: [
          "100",
          "1930 (Citizen Financial Cyber Fraud Reporting System)",
          "101",
          "911"
        ],
        correct: 1,
        explanation: "1930 connects directly to Indian law enforcement and financial intermediaries to freeze fraudulent transactions in real time."
      },
      {
        id: "safe-q4",
        question: "Why should you never click 'Remember Me' or leave accounts signed in on computers in the college library or cyber cafe?",
        options: [
          "It uses up too much electricity",
          "The next student using that computer can access your personal emails, college portal, and private data",
          "It permanently disables the monitor",
          "It downloads computer viruses automatically"
        ],
        correct: 1,
        explanation: "Public computers are shared. Failing to log out allows subsequent users full access to your active session and academic portal."
      },
      {
        id: "safe-q5",
        question: "Which of the following passwords is the strongest and most resistant to automated dictionary attacks?",
        options: [
          "password123",
          "Rahul@2004",
          "Mango#River$Flying82",
          "12345678"
        ],
        correct: 2,
        explanation: "Passphrases combining 3-4 unrelated words with numbers and symbols are easy for humans to remember but mathematically infeasible for computers to brute-force."
      },
      {
        id: "safe-q6",
        question: "What is Two-Factor Authentication (2FA) or 2-Step Verification?",
        options: [
          "Entering your password twice on the same screen",
          "A security process where a user provides two different authentication factors (e.g. password + phone prompt/code) to verify identity",
          "Sharing your password with two best friends",
          "Having two different computer monitors"
        ],
        correct: 1,
        explanation: "2FA ensures that even if someone steals or guesses your password, they cannot breach your account without your physical secondary device."
      }
    ]
  }
];

// Pre-training and Post-training evaluation survey questions
export const skillsAssessmentQuestions = [
  {
    id: "eval-1",
    skill: "College LMS Navigation",
    question: "How confident are you in logging into your college LMS, finding course notes, and uploading assignments in the correct PDF format?",
    levels: [
      { score: 1, label: "Not Confident", desc: "I struggle or need help from friends every time" },
      { score: 2, label: "Somewhat Confident", desc: "I can do basic things but get confused by error messages" },
      { score: 3, label: "Moderately Confident", desc: "I can submit work on time with minor hesitations" },
      { score: 4, label: "Fully Confident", desc: "I can navigate effortlessly and help my classmates" },
    ]
  },
  {
    id: "eval-2",
    skill: "Online Exam & Scholarship Forms",
    question: "Can you fill university exam forms, resize photo/signature scans under 50KB, and verify Aadhaar DBT seeding independently?",
    levels: [
      { score: 1, label: "Not Confident", desc: "I rely completely on cyber cafes and pay ₹100-200 per form" },
      { score: 2, label: "Somewhat Confident", desc: "I have tried but made mistakes in subject codes or file sizes" },
      { score: 3, label: "Moderately Confident", desc: "I can fill forms on my phone/laptop with careful checking" },
      { score: 4, label: "Fully Confident", desc: "I know how to resize images and verify official .gov.in domains" },
    ]
  },
  {
    id: "eval-3",
    skill: "Digital Academic Library (NDLI/DELNET/SWAYAM)",
    question: "Do you know how to search and download free peer-reviewed textbooks, research papers, and IIT video lectures for your degree?",
    levels: [
      { score: 1, label: "Not Aware", desc: "I didn't know these free government platforms existed" },
      { score: 2, label: "Heard of Them", desc: "I have heard names like SWAYAM or NPTEL but never logged in" },
      { score: 3, label: "Basic User", desc: "I have watched a few lectures or downloaded a textbook" },
      { score: 4, label: "Active User", desc: "I regularly use NDLI, SWAYAM, and library portals for study" },
    ]
  },
  {
    id: "eval-4",
    skill: "Productivity & Professional Communication",
    question: "Can you write formal emails to college professors and use basic Google Sheets formulas (=AVERAGE, =COUNTIF) for academic records?",
    levels: [
      { score: 1, label: "Beginner", desc: "I usually message professors on WhatsApp without formal greetings" },
      { score: 2, label: "Basic", desc: "I know basic email but don't know spreadsheet formulas" },
      { score: 3, label: "Proficient", desc: "I format formal subject lines and use basic formulas in sheets" },
      { score: 4, label: "Expert", desc: "I collaborate live on Google Docs and build automated sheets" },
    ]
  },
  {
    id: "eval-5",
    skill: "Cyber Safety & Fraud Prevention",
    question: "Can you distinguish between an authentic college fee portal and a phishing link, and do you know never to share bank OTPs?",
    levels: [
      { score: 1, label: "At Risk", desc: "I frequently click links sent on WhatsApp groups without checking" },
      { score: 2, label: "Cautious", desc: "I hesitate but don't know how to inspect domain names (.edu.in)" },
      { score: 3, label: "Informed", desc: "I always inspect HTTPS padlocks and never share OTPs with anyone" },
      { score: 4, label: "Cyber Champion", desc: "I have 2FA enabled, use passphrases, and know helpline 1930" },
    ]
  }
];
