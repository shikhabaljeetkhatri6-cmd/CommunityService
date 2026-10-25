export const guidesData = [
  {
    id: "g1",
    slug: "lms-login-guide",
    category: "Portal & LMS",
    categoryKey: "portal-lms",
    difficulty: "Beginner",
    readTime: 4,
    translations: {
      en: {
        title: "Logging into the College LMS Portal",
        summary: "Step-by-step instructions to set up your college credentials, log in securely, and find your enrolled courses.",
      },
      hi: {
        title: "कॉलेज LMS पोर्टल में लॉगिन कैसे करें",
        summary: "कॉलेज क्रेडेंशियल्स सेट करने, सुरक्षित रूप से लॉगिन करने और अपने पंजीकृत कोर्स खोजने के आसान चरण।",
      },
      pa: {
        title: "ਕਾਲਜ LMS ਪੋਰਟਲ ਵਿੱਚ ਲਾਗਿਨ ਕਿਵੇਂ ਕਰੀਏ",
        summary: "ਕਾਲਜ ਕ੍ਰੈਡੈਂਸ਼ਿਅਲ ਸੈੱਟ ਕਰਨ, ਸੁਰੱਖਿਅਤ ਲਾਗਿਨ ਕਰਨ ਅਤੇ ਆਪਣੇ ਕੋਰਸ ਲੱਭਣ ਦੇ ਸੌਖੇ ਕਦਮ।",
      }
    },
    prerequisites: ["College Roll Number", "Official College Email Address", "Default Password issued by Admin Office"],
    steps: [
      {
        stepNumber: 1,
        heading: "Locate Your Official College Portal URL",
        detail: "Always ensure you are visiting your institution's verified domain (e.g., https://lms.college.edu.in). Never click on unverified links sent via unofficial Telegram or WhatsApp groups.",
        tip: "Bookmark this portal on your browser for instant, safe future access.",
        mockUi: {
          type: "browser_bar",
          url: "https://lms.college.ac.in/login",
          status: "Secure (SSL Padlock Verified)"
        }
      },
      {
        stepNumber: 2,
        heading: "Enter Roll Number / College Email as Username",
        detail: "Input your Student ID or Roll Number as indicated on your admission slip. For most institutions, the format is 'YYYY/COURSE/ROLL' (e.g., 2026/BCA/042).",
        tip: "Check caps lock. Passwords and usernames are case-sensitive."
      },
      {
        stepNumber: 3,
        heading: "First-Time Login: Reset Default Password",
        detail: "If logging in for the first time with an admin-assigned temporary password (such as Welcome@123), you will be prompted immediately to set a permanent, private password.",
        tip: "Create a password of at least 8 characters with a capital letter, number, and special symbol (e.g., Saathi#2026)."
      },
      {
        stepNumber: 4,
        heading: "Explore the Course Dashboard",
        detail: "Once logged in, click on 'My Enrolled Courses' or 'Dashboard' from the left sidebar. Verify that all your subjects for the current semester appear correctly.",
        tip: "If a subject is missing from your list, report it to the DLASC help desk or your department mentor."
      }
    ],
    quiz: [
      {
        question: "What should you immediately do upon logging in with a default temporary password?",
        options: [
          "Share it with classmates",
          "Change it to a secure, private password",
          "Never log out of the computer",
          "Write it on the public noticeboard"
        ],
        correct: 1,
        explanation: "Always change default passwords immediately to prevent unauthorized access to your academic records."
      }
    ]
  },
  {
    id: "g2",
    slug: "downloading-notes-syllabus",
    category: "Portal & LMS",
    categoryKey: "portal-lms",
    difficulty: "Beginner",
    readTime: 3,
    translations: {
      en: {
        title: "Accessing and Downloading Notes & Syllabus",
        summary: "Learn where professors post lecture slides, PDF e-books, and syllabus documents, and how to organize them offline.",
      },
      hi: {
        title: "नोट्स और पाठ्यक्रम (Syllabus) डाउनलोड करना",
        summary: "जानें कि शिक्षक लेक्चर नोट्स और पीडीएफ कहाँ पोस्ट करते हैं और उन्हें अपने फोन या लैपटॉप में कैसे व्यवस्थित रखें।",
      },
      pa: {
        title: "ਨੋਟਸ ਅਤੇ ਸਿਲੇਬਸ ਡਾਊਨਲੋਡ ਕਰਨਾ",
        summary: "ਜਾਣੋ ਕਿ ਪ੍ਰੋਫੈਸਰ ਲੈਕਚਰ ਨੋਟਸ ਕਿੱਥੇ ਅਪਲੋਡ ਕਰਦੇ ਹਨ ਅਤੇ ਉਹਨਾਂ ਨੂੰ ਫ਼ੋਨ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਕਿਵੇਂ ਸੰਭਾਲਣਾ ਹੈ।",
      }
    },
    prerequisites: ["Logged in LMS Account", "PDF Reader installed (e.g., Adobe Acrobat, Google Drive)"],
    steps: [
      {
        stepNumber: 1,
        heading: "Navigate to the Subject Page",
        detail: "Click on the specific course name from your dashboard. Most professors organize content under 'Announcements', 'Unit 1', 'Unit 2', or 'Resources'.",
        tip: "Check the date next to each file to ensure you are downloading the latest updated version."
      },
      {
        stepNumber: 2,
        heading: "Distinguish File Formats",
        detail: "Recognize common academic file extensions: .pdf (Document), .pptx (Slide Presentation), .docx (Word file), and .zip (Compressed folder of multiple files).",
        tip: "Free mobile apps like WPS Office or Google Docs can open all of these."
      },
      {
        stepNumber: 3,
        heading: "Create an Organized Study Folder",
        detail: "On your phone or laptop storage, create a folder named 'College_Semester_1' and sub-folders for each subject (e.g., 'C_Programming', 'Mathematics'). Save files here rather than keeping them scattered in the 'Downloads' folder.",
        tip: "Good folder organization saves hours of panic before semester exams!"
      }
    ],
    quiz: [
      {
        question: "Why is it best practice to organize downloaded notes into subject folders?",
        options: [
          "It makes your internet faster",
          "It allows fast revision and prevents losing important lecture PDFs before exams",
          "LMS will delete notes if not stored in folders",
          "It reduces battery usage"
        ],
        correct: 1,
        explanation: "Subject-wise organization keeps all unit notes, question banks, and syllabus copies instantly accessible without clutter."
      }
    ]
  },
  {
    id: "g3",
    slug: "uploading-assignments-safely",
    category: "Portal & LMS",
    categoryKey: "portal-lms",
    difficulty: "Beginner",
    readTime: 5,
    translations: {
      en: {
        title: "Uploading Assignments and Checking Submissions",
        summary: "Avoid submission penalties! Learn file size reduction, correct PDF naming formats, and how to verify receipt confirmation.",
      },
      hi: {
        title: "असाइनमेंट अपलोड करना और पुष्टि की जाँच करना",
        summary: "अंतिम समय की गलतियों से बचें! फ़ाइल का आकार छोटा करना, सही नामकरण और सबमिशन रसीद की जाँच करना सीखें।",
      },
      pa: {
        title: "ਅਸਾਈਨਮੈਂਟ ਅਪਲੋਡ ਕਰਨਾ ਅਤੇ ਪੁਸ਼ਟੀ ਚੈੱਕ ਕਰਨਾ",
        summary: "ਆਖਰੀ ਸਮੇਂ ਦੀਆਂ ਮੁਸ਼ਕਲਾਂ ਤੋਂ ਬਚੋ! ਫ਼ਾਈਲ ਸਾਈਜ਼ ਘਟਾਉਣਾ, ਸਹੀ ਨਾਮਕਰਨ ਅਤੇ ਜਮ੍ਹਾਂ ਰਸੀਦ ਵੇਖਣਾ ਸਿੱਖੋ।",
      }
    },
    prerequisites: ["Completed assignment file", "Under 10MB file size"],
    steps: [
      {
        stepNumber: 1,
        heading: "Convert Hand-written or Word Documents to PDF",
        detail: "Most LMS systems require submissions in PDF format to preserve formatting across all devices. Use tools like Microsoft Lens, Adobe Scan, or 'Save As PDF' in Word.",
        tip: "Avoid uploading camera photos (.jpg/.heic) directly as multiple loose images."
      },
      {
        stepNumber: 2,
        heading: "Follow the Standard Naming Convention",
        detail: "Name your file professionally so professors don't mix up student copies: e.g., 'RollNo_Subject_Assignment1.pdf' (e.g., '042_BCA_DBMS_Assignment1.pdf').",
        tip: "Never submit files named 'assignment_final_final_v2.pdf'."
      },
      {
        stepNumber: 3,
        heading: "Click 'Add Submission' & Upload",
        detail: "Find the assignment task, click 'Add Submission', drag your PDF into the file box, and wait until the progress bar reaches 100%.",
        tip: "If file exceeds the portal size limit (usually 5MB or 10MB), use a free tool like ilovepdf.com to compress it."
      },
      {
        stepNumber: 4,
        heading: "Crucial Final Step: Click 'Save Changes' or 'Submit for Grading'",
        detail: "Many students leave the file in 'Draft (Not Submitted)' status! Ensure the status label changes to green 'Submitted for grading'. Take a screenshot of the confirmation page.",
        tip: "Keep the submission screenshot until your professor awards final internal assessment marks."
      }
    ],
    quiz: [
      {
        question: "What color/status confirms your assignment was actually submitted to your professor on Moodle/LMS?",
        options: [
          "Draft (Not Submitted)",
          "Submitted for grading (Green indicator)",
          "File uploaded to browser memory",
          "File in trash bin"
        ],
        correct: 1,
        explanation: "Always confirm that the status explicitly says 'Submitted for grading' and not 'Draft'."
      }
    ]
  },
  {
    id: "g4",
    slug: "exam-form-registration",
    category: "Online Forms",
    categoryKey: "online-forms",
    difficulty: "Intermediate",
    readTime: 6,
    translations: {
      en: {
        title: "Filling College & University Exam Registration Forms",
        summary: "A step-by-step walkthrough to fill university exam forms without errors, verify subject codes, and download the admit card.",
      },
      hi: {
        title: "कॉलेज एवं विश्वविद्यालय परीक्षा फॉर्म भरना",
        summary: "बिना किसी गलती के विश्वविद्यालय परीक्षा फॉर्म भरने, विषय कोड मिलाने और एडमिट कार्ड डाउनलोड करने की संपूर्ण जानकारी।",
      },
      pa: {
        title: "ਕਾਲਜ ਅਤੇ ਯੂਨੀਵਰਸਿਟੀ ਪ੍ਰੀਖਿਆ ਫ਼ਾਰਮ ਭਰਨਾ",
        summary: "ਬਿਨਾਂ ਕਿਸੇ ਗਲਤੀ ਦੇ ਇਮਤਿਹਾਨ ਫ਼ਾਰਮ ਭਰਨ, ਵਿਸ਼ਾ ਕੋਡ ਮਿਲਾਉਣ ਅਤੇ ਰੋਲ ਨੰਬਰ ਸਲਿੱਪ ਡਾਊਨਲੋਡ ਕਰਨ ਦੀ ਪੂਰੀ ਵਿਧੀ।",
      }
    },
    prerequisites: ["Registration Number", "Passport Photo (under 50KB JPG)", "Signature Scan (under 20KB JPG)", "Semester Subject Codes list"],
    steps: [
      {
        stepNumber: 1,
        heading: "Prepare Scanned Photo and Signature in Advance",
        detail: "University exam portals have strict file size requirements (usually 20KB - 50KB in JPG format). Crop your photo neatly on a plain white background before opening the form.",
        tip: "Use free resizing apps or MS Paint to set dimensions to roughly 200x230 pixels."
      },
      {
        stepNumber: 2,
        heading: "Verify Subject Codes Carefully",
        detail: "Select your semester subjects using the official curriculum syllabus code. Example: 'BCA-101 (Programming in C)' vs 'BCA-102 (Discrete Mathematics)'. Check whether you have practical papers selected.",
        tip: "Cross-check the chosen subject codes with your class teacher or batch notice before proceeding to fee payment."
      },
      {
        stepNumber: 3,
        heading: "Preview All Details Before Submission",
        detail: "Double check your name spelling against your 10th/12th certificate, father's name, date of birth, and category. Once the exam portal finalizes the form, corrections usually require a physical university visit and penalty fees.",
        tip: "Read every field line-by-line in the 'Form Preview' mode."
      },
      {
        stepNumber: 4,
        heading: "Pay Exam Fee Through Official Gateway Only",
        detail: "Pay via UPI, Debit Card, or Net Banking on the secure university payment gateway. Do not refresh or press back while the bank transaction is processing.",
        tip: "Save the PDF Payment Receipt with the Unique Transaction ID immediately."
      }
    ],
    quiz: [
      {
        question: "What should you verify with your official college syllabus before submitting the exam form?",
        options: [
          "The college sports schedule",
          "The exact Subject Codes and practical paper selections",
          "The principal's home address",
          "The cafeteria menu"
        ],
        correct: 1,
        explanation: "Subject codes determine your exact question paper; selecting the wrong code can lead to exam hall discrepancies."
      }
    ]
  },
  {
    id: "g5",
    slug: "scholarship-portal-guide",
    category: "Online Forms",
    categoryKey: "online-forms",
    difficulty: "Intermediate",
    readTime: 7,
    translations: {
      en: {
        title: "Applying for Scholarships (NSP & State Portals)",
        summary: "Essential guidance on National Scholarship Portal (NSP) and state schemes: document preparation, Aadhaar seeding, and verification tracking.",
      },
      hi: {
        title: "छात्रवृत्ति (NSP एवं राज्य पोर्टल) के लिए ऑनलाइन आवेदन",
        summary: "राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) और राज्य योजनाओं के लिए दस्तावेज़ तैयार करने, आधार सीडिंग और आवेदन स्थिति ट्रैक करने की मार्गदर्शिका।",
      },
      pa: {
        title: "ਵਜ਼ੀਫ਼ਾ (NSP ਅਤੇ ਸਟੇਟ ਪੋਰਟਲ) ਲਈ ਆਨਲਾਈਨ ਅਪਲਾਈ ਕਰਨਾ",
        summary: "ਨੈਸ਼ਨਲ ਸਕਾਲਰਸ਼ਿਪ ਪੋਰਟਲ (NSP) 'ਤੇ ਦਸਤਾਵੇਜ਼ ਤਿਆਰ ਕਰਨ, ਆਧਾਰ ਸੀਡਿੰਗ ਅਤੇ ਸਟੇਟਸ ਟਰੈਕ ਕਰਨ ਦੀ ਵਿਸਤ੍ਰਿਤ ਜਾਣਕਾਰੀ।",
      }
    },
    prerequisites: ["Aadhaar Card linked with Mobile & Active Bank Account", "Income Certificate (Valid for current FY)", "Caste/Category Certificate (if applicable)", "Previous Year Marksheet", "College Fee Receipt"],
    steps: [
      {
        stepNumber: 1,
        heading: "Crucial Requirement: Aadhaar-Seeded Bank Account (DBT Enabled)",
        detail: "Direct Benefit Transfer (DBT) requires your bank account to be linked to your Aadhaar through the NPCI mapper. A normal bank account link is not enough; request your bank manager for 'Aadhaar NPCI Seeding'.",
        tip: "Verify your DBT status on the official UIDAI portal or bank mobile app."
      },
      {
        stepNumber: 2,
        heading: "Register with OTR (One Time Registration) on NSP",
        detail: "The National Scholarship Portal now uses OTR. Download the Aadhaar FaceRD app on mobile or use OTP verification to generate your unique 14-digit OTR number.",
        tip: "Keep the phone registered with Aadhaar charged and nearby for OTP generation."
      },
      {
        stepNumber: 3,
        heading: "Select Scheme & Upload Documents",
        detail: "Choose between Post-Matric Scholarship, Merit-cum-Means, or State Specific Schemes. Upload PDF scans of your income certificate, bonafide student certificate (signed by College Principal), and previous year marks.",
        tip: "Ensure all uploaded certificates are clear and not cut off at the edges."
      },
      {
        stepNumber: 4,
        heading: "Submit Physical Documents to College Nodal Officer",
        detail: "Online submission is only step one. Print the completed application summary and submit it to the College Scholarship Nodal Officer for Institute-Level Verification.",
        tip: "Keep a xerox copy of the signed submission slip with the date stamp."
      }
    ],
    quiz: [
      {
        question: "Why must your bank account have Aadhaar NPCI Seeding for government scholarships?",
        options: [
          "It is optional and does not affect payment",
          "Government DBT scholarship funds are transferred directly via the NPCI Aadhaar bridge",
          "To allow professors to view your bank balance",
          "To waive off all college exams"
        ],
        correct: 1,
        explanation: "Direct Benefit Transfer (DBT) requires active NPCI Aadhaar seeding for scholarships to reach your bank account."
      }
    ]
  },
  {
    id: "g6",
    slug: "safe-online-fee-payment",
    category: "Online Forms",
    categoryKey: "online-forms",
    difficulty: "Beginner",
    readTime: 4,
    translations: {
      en: {
        title: "Safe Online Fee Payment & Transaction Verification",
        summary: "How to safely pay semester or admission fees online, recognize secure HTTPS gateways, and resolve pending transaction issues.",
      },
      hi: {
        title: "सुरक्षित ऑनलाइन फ़ीस भुगतान और रसीद सत्यापन",
        summary: "सेमेस्टर या प्रवेश फ़ीस का सुरक्षित भुगतान करने, HTTPS गेटवे की पहचान करने और अटके हुए भुगतानों को हल करने का तरीका।",
      },
      pa: {
        title: "ਸੁਰੱਖਿਅਤ ਆਨਲਾਈਨ ਫ਼ੀਸ ਭੁਗਤਾਨ ਅਤੇ ਰਸੀਦ ਪੁਸ਼ਟੀ",
        summary: "ਸਮੈਸਟਰ ਜਾਂ ਦਾਖ਼ਲਾ ਫ਼ੀਸ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਭਰਨ, HTTPS ਗੇਟਵੇਅ ਦੀ ਪਛਾਣ ਅਤੇ ਪੈਂਡਿੰਗ ਪੇਮੈਂਟਾਂ ਦੇ ਹੱਲ ਲਈ ਗਾਈਡ।",
      }
    },
    prerequisites: ["Official College ERP/Payment link", "Sufficient bank balance", "Mobile phone with registered SIM for OTP"],
    steps: [
      {
        stepNumber: 1,
        heading: "Verify the Payment Page URL and Padlock",
        detail: "Check the address bar. Secure payment gateways will display 'https://' and an official payment gateway domain like SBI Collect, BillDesk, Razorpay, or HDFC SmartHub. Never pay on personal UPI QR codes sent in chat groups.",
        tip: "Official college accounts will show the registered educational institution name on the payment page."
      },
      {
        stepNumber: 2,
        heading: "Do Not Press 'Back' or 'Refresh'",
        detail: "While the payment gateway communicates with your bank, do not refresh the page or press the browser back button. Doing so can cause double debits or transaction timeouts.",
        tip: "Wait patiently for the screen to auto-redirect back to the college confirmation page."
      },
      {
        stepNumber: 3,
        heading: "What to Do If Money Is Debited But Portal Shows 'Pending'?",
        detail: "Do not immediately make a second payment! Most banking gateways reconcile automated transactions within 24 to 48 hours. Note down your Bank Reference/UTR Number and submit a ticket on our Digital Saathi Help Desk.",
        tip: "Check your bank passbook/SMS for the 12-digit UTR number."
      }
    ],
    quiz: [
      {
        question: "If bank balance is debited but college portal still shows fee as 'Unpaid', what is the first rule?",
        options: [
          "Immediately pay again 3 times",
          "Wait 24-48 hours for bank reconciliation and note down the UTR/Reference number",
          "Delete your bank account",
          "Assume you failed the semester"
        ],
        correct: 1,
        explanation: "Automatic reconciliation usually updates the status within 24-48 hours; never pay twice without checking with the college accounts department."
      }
    ]
  },
  {
    id: "g7",
    slug: "accessing-delnet-swayam-nptel",
    category: "Digital Library",
    categoryKey: "digital-library",
    difficulty: "Beginner",
    readTime: 5,
    translations: {
      en: {
        title: "Accessing DELNET, NPTEL and SWAYAM Resources",
        summary: "Unlock free access to lakhs of research papers, inter-library book loans, IIT video lectures, and credit-transfer courses.",
      },
      hi: {
        title: "DELNET, NPTEL और SWAYAM संसाधनों का उपयोग करना",
        summary: "हजारों रिसर्च पेपर्स, अंतर-पुस्तकालय पुस्तक ऋण, IIT वीडियो लेक्चर्स और क्रेडिट-ट्रांसफर पाठ्यक्रमों तक मुफ्त पहुँच प्राप्त करें।",
      },
      pa: {
        title: "DELNET, NPTEL ਅਤੇ SWAYAM ਸਰੋਤਾਂ ਦੀ ਵਰਤੋਂ ਕਰਨਾ",
        summary: "ਲੱਖਾਂ ਖੋਜ ਪੱਤਰਾਂ, ਇੰਟਰ-ਲਾਇਬ੍ਰੇਰੀ ਪੁਸਤਕਾਂ, IIT ਵੀਡੀਓ ਲੈਕਚਰਾਂ ਅਤੇ ਕ੍ਰੈਡਿਟ-ਟ੍ਰਾਂਸਫਰ ਕੋਰਸਾਂ ਤੱਕ ਮੁਫ਼ਤ ਪਹੁੰਚ ਹਾਸਲ ਕਰੋ।",
      }
    },
    prerequisites: ["College Library Membership Card (for DELNET login)", "Gmail account (for SWAYAM/NPTEL)"],
    steps: [
      {
        stepNumber: 1,
        heading: "Understanding the Trio: DELNET vs NPTEL vs SWAYAM",
        detail: "DELNET is India's leading library network connecting thousands of university libraries for book loans and journal articles. NPTEL provides IIT/IISc engineering and science video lectures. SWAYAM is the Ministry of Education's MOOC platform allowing students to earn UGC credit transfers.",
        tip: "All Indian college students are entitled to access these resources for free!"
      },
      {
        stepNumber: 2,
        heading: "Obtain DELNET Credentials from College Librarian",
        detail: "Ask your college librarian for the institutional DELNET username and password. Visit delnet.in to search rare textbooks, thesis repositories, and full-text e-journals.",
        tip: "You can request rare books to be delivered to your college library via DELNET Inter-Library Loan."
      },
      {
        stepNumber: 3,
        heading: "Enroll in a SWAYAM / NPTEL Course",
        detail: "Visit swayam.gov.in, sign in with your Google account, and browse courses by faculty from IITs, IIMs, and Central Universities. Watching course lectures and downloading PDFs is completely free.",
        tip: "Registering for the proctored exam is optional and allows college credit transfer."
      }
    ],
    quiz: [
      {
        question: "Which Indian platform allows college students to take free online courses prepared by IITs and Central Universities?",
        options: [
          "TikTok",
          "SWAYAM / NPTEL",
          "Netflix",
          "Tor Browser"
        ],
        correct: 1,
        explanation: "SWAYAM is the Government of India's official digital learning initiative partnered with IITs and UGC."
      }
    ]
  },
  {
    id: "g8",
    slug: "google-docs-sheets-slides",
    category: "Productivity Tools",
    categoryKey: "productivity",
    difficulty: "Beginner",
    readTime: 6,
    translations: {
      en: {
        title: "Mastering Google Docs, Sheets & Slides for College Work",
        summary: "Create formatted lab manuals, track attendance in Sheets with formulas, build presentation slides, and collaborate live with classmates.",
      },
      hi: {
        title: "कॉलेज प्रोजेक्ट्स के लिए Google Docs, Sheets और Slides सीखें",
        summary: "प्रोजेक्ट रिपोर्ट तैयार करें, शीट्स में फॉर्मूलों से डेटा संभालें, शानदार प्रेजेंटेशन बनाएं और सहपाठियों के साथ मिलकर काम करें।",
      },
      pa: {
        title: "ਕਾਲਜ ਪ੍ਰੋਜੈਕਟਾਂ ਲਈ Google Docs, Sheets ਅਤੇ Slides ਸਿੱਖੋ",
        summary: "ਪ੍ਰੋਜੈਕਟ ਰਿਪੋਰਟਾਂ ਤਿਆਰ ਕਰੋ, ਸ਼ੀਟਾਂ ਵਿੱਚ ਫਾਰਮੂਲਿਆਂ ਨਾਲ ਕੰਮ ਕਰੋ, ਪ੍ਰੈਜ਼ੈਂਟੇਸ਼ਨ ਬਣਾਓ ਅਤੇ ਦੋਸਤਾਂ ਨਾਲ ਮਿਲ ਕੇ ਕੰਮ ਕਰੋ।",
      }
    },
    prerequisites: ["Free Google Account (@gmail.com or @college.edu.in)"],
    steps: [
      {
        stepNumber: 1,
        heading: "Google Docs: College Project Formatting",
        detail: "Set font to standard academic typography (Times New Roman or Arial, 12pt, 1.5 line spacing). Use 'Heading 1' and 'Heading 2' so Google Docs can generate an automated Table of Contents.",
        tip: "Use 'File > Download > PDF Document (.pdf)' to generate clean final submissions."
      },
      {
        stepNumber: 2,
        heading: "Google Sheets: Essential Student Formulas",
        detail: "Learn three basic formulas: =SUM(A1:A10) to total marks, =AVERAGE(B1:B10) to calculate percentage, and =COUNTIF(C1:C30, \"P\") to calculate your exact monthly attendance percentage.",
        tip: "Freeze the top row (View > Freeze > 1 row) so column headers stay visible when scrolling long lists."
      },
      {
        stepNumber: 3,
        heading: "Google Slides: The 5x5 Presentation Rule",
        detail: "Keep presentation slides readable from the back of the classroom: maximum 5 bullet points per slide, and no more than 5-7 words per line. Rely on diagrams and charts rather than paragraphs of text.",
        tip: "Use consistent color themes matching your presentation topic."
      },
      {
        stepNumber: 4,
        heading: "Real-time Collaboration & Sharing Permissions",
        detail: "Click the blue 'Share' button in the top right corner. Choose 'Viewer', 'Commenter', or 'Editor'. Never set sensitive documents to 'Anyone with the link can edit'.",
        tip: "Always share with specific student email addresses for group project security."
      }
    ],
    quiz: [
      {
        question: "Which formula in Google Sheets helps you count how many days you were marked 'P' (Present)?",
        options: [
          "=TOTAL('P')",
          "=COUNTIF(range, \"P\")",
          "=FIND('Present')",
          "=MATH('attendance')"
        ],
        correct: 1,
        explanation: "=COUNTIF() evaluates a range and counts cells matching a specific criteria like 'P'."
      }
    ]
  },
  {
    id: "g9",
    slug: "professional-email-writing",
    category: "Productivity Tools",
    categoryKey: "productivity",
    difficulty: "Beginner",
    readTime: 4,
    translations: {
      en: {
        title: "Writing Professional Emails to Professors & HODs",
        summary: "Master formal email etiquette, clear subject lines, respectful salutations, and how to write sick leave or recommendation requests.",
      },
      hi: {
        title: "प्रोफेसर और HOD को औपचारिक (Professional) ईमेल लिखना",
        summary: "औपचारिक ईमेल शिष्टाचार, स्पष्ट विषय (Subject), आदरपूर्ण संबोधन और छुट्टी या सिफारिश पत्र के लिए ईमेल का सही प्रारूप सीखें।",
      },
      pa: {
        title: "ਪ੍ਰੋਫੈਸਰ ਅਤੇ ਵਿਭਾਗ ਮੁਖੀ ਨੂੰ ਪ੍ਰੋਫੈਸ਼ਨਲ ਈਮੇਲ ਲਿਖਣਾ",
        summary: "ਰਸਮੀ ਈਮੇਲ ਤਰੀਕੇ, ਸਪਸ਼ਟ ਵਿਸ਼ਾ ਲਾਈਨ, ਸਤਿਕਾਰਯੋਗ ਸੰਬੋਧਨ ਅਤੇ ਛੁੱਟੀ ਜਾਂ ਸਿਫ਼ਾਰਸ਼ੀ ਪੱਤਰ ਲਈ ਸਹੀ ਫ਼ਾਰਮੈਟ ਸਿੱਖੋ।",
      }
    },
    prerequisites: ["Active Email Account"],
    steps: [
      {
        stepNumber: 1,
        heading: "The Golden Rule: Never Leave the Subject Line Blank",
        detail: "Professors receive hundreds of emails daily. Write a specific, identifiable subject line: e.g., 'Leave Request: Amanpreet Singh (BCA 1st Year, Roll No. 042)' or 'Query regarding DBMS Assignment 2 submission'.",
        tip: "A vague subject like 'urgent' or 'hi sir' often gets sent directly to spam or ignored."
      },
      {
        stepNumber: 2,
        heading: "Use Formal Salutations",
        detail: "Begin with 'Respected Professor [Last Name],' or 'Dear Dr. [Last Name],'. Avoid informal greetings like 'Hey', 'Hello Sir ji', or WhatsApp-style abbreviations ('pls', 'thx', 'u').",
        tip: "Always end with 'Warm regards,' or 'Sincerely,' followed by your full name, roll number, course, and section."
      },
      {
        stepNumber: 3,
        heading: "Attach Files Before Typing the Body",
        detail: "It is extremely common to write 'Please find attached the file' and forget to attach it! Form the habit of attaching your document first, then writing the message.",
        tip: "Ensure your attachment has a clean, professional filename."
      }
    ],
    quiz: [
      {
        question: "Which of the following is the most professional subject line when emailing a college professor?",
        options: [
          "hey check this fast",
          "Help: Query regarding Lab Assignment 3 - Amanpreet (Roll 042, BCA Sem 1)",
          "URGENT PLS REPLY",
          "[No Subject]"
        ],
        correct: 1,
        explanation: "A professional subject line specifies the purpose, subject, student name, roll number, and course."
      }
    ]
  },
  {
    id: "g10",
    slug: "installing-using-vs-code",
    category: "Coding Starter",
    categoryKey: "coding",
    difficulty: "Beginner",
    readTime: 6,
    translations: {
      en: {
        title: "Installing & Configuring Visual Studio Code",
        summary: "Step-by-step setup of the world's most popular code editor, installing essential student extensions, and running your first script.",
      },
      hi: {
        title: "Visual Studio Code (VS Code) इंस्टॉल और सेटअप करना",
        summary: "दुनिया के सबसे लोकप्रिय कोड एडिटर को इंस्टॉल करने, ज़रूरी एक्सटेंशन जोड़ने और अपना पहला प्रोग्राम चलाने की पूरी गाइड।",
      },
      pa: {
        title: "Visual Studio Code (VS Code) ਇੰਸਟਾਲ ਅਤੇ ਸੈੱਟਅੱਪ ਕਰਨਾ",
        summary: "ਦੁਨੀਆ ਦੇ ਸਭ ਤੋਂ ਮਸ਼ਹੂਰ ਕੋਡ ਐਡੀਟਰ ਨੂੰ ਸਥਾਪਿਤ ਕਰਨ, ਜ਼ਰੂਰੀ ਐਕਸਟੈਂਸ਼ਨਾਂ ਜੋੜਨ ਅਤੇ ਪਹਿਲਾ ਪ੍ਰੋਗਰਾਮ ਚਲਾਉਣ ਦੀ ਜਾਣਕਾਰੀ।",
      }
    },
    prerequisites: ["Windows, Mac or Linux Computer", "Internet connection for downloading (approx. 100MB)"],
    steps: [
      {
        stepNumber: 1,
        heading: "Download from the Official Source Only",
        detail: "Visit https://code.visualstudio.com. Download the User Installer for Windows (or your relevant OS). Never download IDEs from third-party torrent or crack websites.",
        tip: "During installation, tick the checkboxes: 'Add \"Open with Code\" action' and 'Add to PATH'."
      },
      {
        stepNumber: 2,
        heading: "Install Vital Beginner Extensions",
        detail: "Click the Extensions icon on the left sidebar (Ctrl+Shift+X). Install: 1) Python (by Microsoft) if learning Python, 2) C/C++ (by Microsoft) for college labs, 3) Prettier (for automatic clean code formatting).",
        tip: "Extensions turn VS Code into a superpower tailored for your exact college subjects."
      },
      {
        stepNumber: 3,
        heading: "Open a Project Folder, Not Individual Files",
        detail: "Always click 'File > Open Folder...' and choose a dedicated folder like 'C:\\CollegeCoding\\Practice'. This allows VS Code to manage multiple files, headers, and terminal commands together.",
        tip: "Press Ctrl + ` (backtick) to open the built-in terminal directly inside VS Code."
      }
    ],
    quiz: [
      {
        question: "What keyboard shortcut in VS Code opens the built-in terminal?",
        options: [
          "Ctrl + Alt + Delete",
          "Ctrl + ` (Backtick)",
          "Shift + F4",
          "Alt + T"
        ],
        correct: 1,
        explanation: "Ctrl + ` (tilde/backtick key next to 1) toggles the integrated terminal in VS Code."
      }
    ]
  },
  {
    id: "g11",
    slug: "replit-programiz-colab",
    category: "Coding Starter",
    categoryKey: "coding",
    difficulty: "Beginner",
    readTime: 4,
    translations: {
      en: {
        title: "No Laptop? Code on Phone & Browser with Replit, Programiz & Colab",
        summary: "Discover zero-install online coding sandboxes that run in any phone browser. Perfect for students without personal laptops.",
      },
      hi: {
        title: "लैपटॉप नहीं है? फोन व ब्राउज़र पर Replit, Programiz और Colab से कोडिंग करें",
        summary: "बिना किसी इंस्टॉलेशन के किसी भी स्मार्टफोन ब्राउज़र में कोड रन करने वाले टूल्स। बिना लैपटॉप वाले विद्यार्थियों के लिए वरदान।",
      },
      pa: {
        title: "ਲੈਪਟਾਪ ਨਹੀਂ ਹੈ? ਫ਼ੋਨ 'ਤੇ Replit, Programiz ਅਤੇ Colab ਰਾਹੀਂ ਕੋਡਿੰਗ ਕਰੋ",
        summary: "ਬਿਨਾਂ ਕਿਸੇ ਇੰਸਟਾਲੇਸ਼ਨ ਦੇ ਫ਼ੋਨ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਕੋਡ ਚਲਾਉਣ ਦੇ ਮੁਫ਼ਤ ਤਰੀਕੇ। ਬਿਨਾਂ ਲੈਪਟਾਪ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਬਿਹਤਰੀਨ ਟੂਲ।",
      }
    },
    prerequisites: ["Any smartphone or computer with internet browser (Chrome, Edge, Firefox)"],
    steps: [
      {
        stepNumber: 1,
        heading: "Programiz Online Compiler (Fastest for Daily Lab Practice)",
        detail: "Visit programiz.com/c-programming/online-compiler or programiz.com/python-programming/online-compiler. It opens instantly without any account login and runs C, C++, Java, and Python with a single click of the 'Run' button.",
        tip: "Works flawlessly on budget 4G mobile phones!"
      },
      {
        stepNumber: 2,
        heading: "Replit (For Full Multi-file Projects & Collaboration)",
        detail: "Sign up at replit.com. Replit provides a full virtual Linux computer in the cloud. You can write web pages (HTML/CSS/JS), Python scripts, and share your project link with teachers or project partners.",
        tip: "Install the free Replit app from Google Play Store or Apple App Store."
      },
      {
        stepNumber: 3,
        heading: "Google Colab (For Data Science & AI)",
        detail: "Visit colab.research.google.com with your Gmail account. It gives free access to high-performance cloud computers (GPUs) without needing an expensive laptop.",
        tip: "Run code block-by-block and see immediate charts and tables."
      }
    ],
    quiz: [
      {
        question: "Can a student learn and practice C or Python coding if they do not own a laptop?",
        options: [
          "No, it is impossible without a ₹50,000 laptop",
          "Yes! By using free browser compilers like Programiz, Replit, or Google Colab on their smartphone",
          "Only if they buy a gaming computer",
          "Only in cyber cafes"
        ],
        correct: 1,
        explanation: "Cloud compilers and browser sandboxes allow any student with a basic smartphone to practice real coding for free."
      }
    ]
  },
  {
    id: "g12",
    slug: "github-starter-guide",
    category: "Coding Starter",
    categoryKey: "coding",
    difficulty: "Intermediate",
    readTime: 6,
    translations: {
      en: {
        title: "Creating a GitHub Account & Uploading Your First Project",
        summary: "Build your student developer portfolio! Learn Git basics (git init, add, commit, push) and showcase your college projects to future recruiters.",
      },
      hi: {
        title: "GitHub खाता बनाना और अपना पहला प्रोजेक्ट अपलोड करना",
        summary: "अपना छात्र डेवलपर पोर्टफोलियो बनाएं! Git की बुनियादी कमांड्स (init, add, commit, push) सीखें और अपने प्रोजेक्ट्स प्रदर्शित करें।",
      },
      pa: {
        title: "GitHub ਖਾਤਾ ਬਣਾਉਣਾ ਅਤੇ ਪਹਿਲਾ ਪ੍ਰੋਜੈਕਟ ਅਪਲੋਡ ਕਰਨਾ",
        summary: "ਆਪਣਾ ਵਿਦਿਆਰਥੀ ਪੋਰਟਫੋਲੀਓ ਬਣਾਓ! Git ਦੀਆਂ ਮੁਢਲੀਆਂ ਕਮਾਂਡਾਂ ਸਿੱਖੋ ਅਤੇ ਨੌਕਰੀਆਂ ਲਈ ਆਪਣੇ ਪ੍ਰੋਜੈਕਟ ਆਨਲਾਈਨ ਦਿਖਾਓ।",
      }
    },
    prerequisites: ["Computer with Git installed", "GitHub.com free account"],
    steps: [
      {
        stepNumber: 1,
        heading: "Sign Up for GitHub and Claim Student Developer Pack",
        detail: "Visit github.com and register with your official college email ID (.edu.in or college domain). You can apply for the free GitHub Student Developer Pack to get ₹1,00,000+ worth of free cloud tools and domain names.",
        tip: "Choose a professional username you will be proud to put on your resume (e.g., amanpreet-dev)."
      },
      {
        stepNumber: 2,
        heading: "The 4 Core Git Commands Every Student Must Know",
        detail: "Open your terminal in your project folder and run:\n1) git init (Initializes repository)\n2) git add . (Stages all changed files)\n3) git commit -m \"First college project commit\" (Saves a snapshot)\n4) git push -u origin main (Uploads to GitHub cloud).",
        tip: "Think of 'commit' as taking a permanent checkpoint in a video game."
      },
      {
        stepNumber: 3,
        heading: "Create a Beautiful README.md",
        detail: "Every recruiter checks the README. Include project title, what it does, screenshots, technologies used, and how to run it. GitHub renders this nicely on your project home page.",
        tip: "Add a link to your GitHub profile on your LinkedIn account."
      }
    ],
    quiz: [
      {
        question: "Which Git command saves a permanent snapshot of your staged files with a descriptive message?",
        options: [
          "git exit",
          "git commit -m \"Your message\"",
          "git destroy",
          "git shutdown"
        ],
        correct: 1,
        explanation: "git commit records changes to the repository with an explanatory message."
      }
    ]
  },
  {
    id: "g13",
    slug: "identifying-phishing-otp-scams",
    category: "Digital Safety",
    categoryKey: "safety",
    difficulty: "Beginner",
    readTime: 5,
    translations: {
      en: {
        title: "Identifying Phishing Links, Fake Fee Portals & OTP Scams",
        summary: "Protect your hard-earned college fees and identity! Discover real scam examples targeting Indian students and how to verify authenticity.",
      },
      hi: {
        title: "फ़िशिंग लिंक, फ़र्ज़ी फ़ीस पोर्टल और OTP धोखाधड़ी की पहचान",
        summary: "अपनी फ़ीस और पहचान को सुरक्षित रखें! छात्रों को निशाना बनाने वाले असली घोटालों के उदाहरण और सत्यता परखने के अचूक तरीके।",
      },
      pa: {
        title: "ਫ਼ਿਸ਼ਿੰਗ ਲਿੰਕਾਂ, ਜਾਅਲੀ ਫ਼ੀਸ ਪੋਰਟਲਾਂ ਅਤੇ OTP ਠੱਗੀ ਦੀ ਪਛਾਣ",
        summary: "ਆਪਣੀ ਫ਼ੀਸ ਅਤੇ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਦੀ ਰਾਖੀ ਕਰੋ! ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਨਿਸ਼ਾਨਾ ਬਣਾਉਣ ਵਾਲੇ ਅਸਲ ਘੋਟਾਲਿਆਂ ਤੋਂ ਬਚਣ ਦੇ ਸੌਖੇ ਨੁਕਤੇ।",
      }
    },
    prerequisites: ["Awareness of fake WhatsApp messages & unofficial SMS"],
    steps: [
      {
        stepNumber: 1,
        heading: "Inspect the Domain Name (Before the First Slash)",
        detail: "Scammers create look-alike domains. Legitimate college sites end in .edu.in or .ac.in. Fraudsters register domains like 'college-feepayment-portal.xyz' or 'scholarship-govt-approval.top'. Notice the exact spelling!",
        tip: "If a link asks for your password or debit card PIN, stop immediately."
      },
      {
        stepNumber: 2,
        heading: "The Golden Rule of OTP (One Time Password)",
        detail: "An OTP is your digital signature to DEBIT money from your bank account. No college official, bank manager, or scholarship clerk will EVER call you requesting an OTP.",
        tip: "Never type an OTP on a screen unless YOU initiated the transaction yourself."
      },
      {
        stepNumber: 3,
        heading: "Beware of Fake 'Urgent Exam Cancellation' WhatsApp Forwards",
        detail: "Rumors spread quickly in student groups. Before panicking about postponed exams, revised datesheets, or fee deadlines, always check the official college website or ask your DLASC class volunteer.",
        tip: "Look for official signatures and stamp seals on legitimate circulars."
      },
      {
        stepNumber: 4,
        heading: "Emergency Action: What If You Suspect You Were Scammed?",
        detail: "1) Immediately dial National Cyber Helpline 1930 (Government of India).\n2) Freeze your bank account/UPI via your bank's toll-free number.\n3) Change your email and college portal passwords immediately.\n4) File an official complaint on cybercrime.gov.in.",
        tip: "Speed is critical — reporting financial fraud within the first 2 hours gives the highest recovery rate."
      }
    ],
    quiz: [
      {
        question: "What is the official National Cyber Crime Reporting helpline number in India for reporting online financial fraud?",
        options: [
          "100",
          "1930",
          "108",
          "911"
        ],
        correct: 1,
        explanation: "1930 is the dedicated 24x7 Citizen Financial Cyber Fraud Reporting and Management helpline in India."
      }
    ]
  },
  {
    id: "g14",
    slug: "password-security-two-factor-auth",
    category: "Digital Safety",
    categoryKey: "safety",
    difficulty: "Beginner",
    readTime: 4,
    translations: {
      en: {
        title: "Creating Strong Passwords & Setting up 2FA (Two-Factor Auth)",
        summary: "Protect your college email, LMS, and social accounts from unauthorized access using passphrases and two-factor authentication.",
      },
      hi: {
        title: "मजबूत पासवर्ड बनाना और टू-फैक्टर ऑथेंटिकेशन (2FA) चालू करना",
        summary: "पासफ़्रेज़ और 2FA का उपयोग करके अपने कॉलेज ईमेल, LMS और सोशल मीडिया खातों को हैक होने से सुरक्षित रखने के आसान उपाय।",
      },
      pa: {
        title: "ਮਜ਼ਬੂਤ ਪਾਸਵਰਡ ਬਣਾਉਣਾ ਅਤੇ 2FA (ਟੂ-ਫੈਕਟਰ ਪ੍ਰਮਾਣੀਕਰਨ) ਲਗਾਉਣਾ",
        summary: "ਆਪਣੇ ਕਾਲਜ ਈਮੇਲ, LMS ਅਤੇ ਹੋਰ ਖਾਤਿਆਂ ਨੂੰ ਅਣਅਧਿਕਾਰਤ ਪਹੁੰਚ ਤੋਂ ਬਚਾਉਣ ਲਈ ਪਾਸਫ੍ਰੇਜ਼ ਅਤੇ 2FA ਦੀ ਵਰਤੋਂ ਕਰਨਾ ਸਿੱਖੋ।",
      }
    },
    prerequisites: ["Smartphone with Google Authenticator or SMS verification"],
    steps: [
      {
        stepNumber: 1,
        heading: "Stop Using Predictable Passwords",
        detail: "Avoid your name + birth year (e.g., 'Rahul@2004'), your roll number, or your mobile number. Hackers use automated dictionaries that test millions of common combinations in seconds.",
        tip: "Use the 'Passphrase' method: combine 3 or 4 unrelated words like 'BlueMangoFlying#92'."
      },
      {
        stepNumber: 2,
        heading: "Enable 2-Step Verification on Your Google / College Account",
        detail: "Go to myaccount.google.com > Security > 2-Step Verification. Even if someone discovers your password, they cannot log in without the physical prompt on your smartphone.",
        tip: "Save backup codes in a private notebook at home in case you lose your phone."
      },
      {
        stepNumber: 3,
        heading: "Always Log Out from Shared Campus Lab Computers",
        detail: "When using computers in the college library or computer center, always click 'Sign Out' and close the browser window. Never leave 'Remember Me' checked on public machines.",
        tip: "Use 'Incognito' or 'Private Window' mode on public lab computers."
      }
    ],
    quiz: [
      {
        question: "Why is 2-Step Verification (2FA) essential for your college email?",
        options: [
          "It makes your internet connection faster",
          "Even if a hacker knows your password, they cannot access your account without your phone verification",
          "It is required by the college cafeteria",
          "It automatically solves online quizzes"
        ],
        correct: 1,
        explanation: "Two-factor authentication adds a second layer of defense, blocking 99% of automated account takeovers."
      }
    ]
  }
];
