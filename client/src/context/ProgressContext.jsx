import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const ProgressContext = createContext();

const initialHelpRequests = [
  {
    id: "DS-REQ-1082",
    topic: "LMS",
    subject: "Cannot see BCA-102 Discrete Maths on Dashboard",
    message: "I registered for BCA Semester 1 last week. In my LMS course list, only Programming in C appears, but Discrete Mathematics is missing. My teacher says internal marks will be uploaded here.",
    studentName: "Amanpreet Singh",
    rollNo: "2026/BCA/042",
    course: "BCA 1st Year",
    status: "In Progress",
    assignedTo: "Rahul Sharma (Volunteer Lead)",
    createdAt: "2026-10-22T14:30:00Z",
    responseNote: "Forwarded to College Computer Center for batch sync. Will update by tomorrow 11 AM."
  },
  {
    id: "DS-REQ-1054",
    topic: "Forms",
    subject: "Exam Form Photo upload rejecting under 50KB",
    message: "Whenever I upload my passport photo on the university exam portal, it displays 'Error: Dimensions invalid'.",
    studentName: "Amanpreet Singh",
    rollNo: "2026/BCA/042",
    course: "BCA 1st Year",
    status: "Resolved",
    assignedTo: "Pooja Verma (Volunteer)",
    createdAt: "2026-10-18T10:15:00Z",
    responseNote: "Assisted student via Digital Saathi help desk to resize image to 200x230px using free tool. Form submitted successfully!"
  }
];

export const ProgressProvider = ({ children }) => {
  const { user } = useAuth();

  // Completed guides
  const [completedGuides, setCompletedGuides] = useState(() => {
    const saved = localStorage.getItem('ds_completed_guides');
    return saved ? JSON.parse(saved) : ['g1', 'g2', 'g13'];
  });

  // Quiz scores history
  const [quizScores, setQuizScores] = useState(() => {
    const saved = localStorage.getItem('ds_quiz_scores');
    return saved ? JSON.parse(saved) : [
      { categoryId: 'portal-lms', score: 5, total: 5, percentage: 100, completedAt: '2026-10-20T16:20:00Z' },
      { categoryId: 'safety', score: 5, total: 6, percentage: 83, completedAt: '2026-10-22T11:45:00Z' },
      { categoryId: 'productivity', score: 4, total: 5, percentage: 80, completedAt: '2026-10-24T09:10:00Z' }
    ];
  });

  // Bookmarked library resources
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('ds_bookmarks');
    return saved ? JSON.parse(saved) : ['lib-1', 'lib-2', 'lib-3'];
  });

  // Help Desk tickets
  const [helpRequests, setHelpRequests] = useState(() => {
    const saved = localStorage.getItem('ds_help_requests');
    return saved ? JSON.parse(saved) : initialHelpRequests;
  });

  // Skills assessment (Pre & Post training evaluation)
  const [assessment, setAssessment] = useState(() => {
    const saved = localStorage.getItem('ds_skills_assessment');
    return saved ? JSON.parse(saved) : {
      preTraining: {
        date: '2026-09-01T10:00:00Z',
        scores: { 'eval-1': 2, 'eval-2': 1, 'eval-3': 1, 'eval-4': 2, 'eval-5': 2 },
        totalScore: 8,
        maxScore: 20,
        percentage: 40
      },
      postTraining: {
        date: '2026-10-24T18:00:00Z',
        scores: { 'eval-1': 4, 'eval-2': 4, 'eval-3': 3, 'eval-4': 4, 'eval-5': 4 },
        totalScore: 19,
        maxScore: 20,
        percentage: 95
      }
    };
  });

  // Registered workshops
  const [registeredWorkshops, setRegisteredWorkshops] = useState(() => {
    const saved = localStorage.getItem('ds_workshops');
    return saved ? JSON.parse(saved) : ['ws-1'];
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('ds_completed_guides', JSON.stringify(completedGuides));
  }, [completedGuides]);

  useEffect(() => {
    localStorage.setItem('ds_quiz_scores', JSON.stringify(quizScores));
  }, [quizScores]);

  useEffect(() => {
    localStorage.setItem('ds_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('ds_help_requests', JSON.stringify(helpRequests));
  }, [helpRequests]);

  useEffect(() => {
    localStorage.setItem('ds_skills_assessment', JSON.stringify(assessment));
  }, [assessment]);

  useEffect(() => {
    localStorage.setItem('ds_workshops', JSON.stringify(registeredWorkshops));
  }, [registeredWorkshops]);

  // Mark guide complete toggle
  const toggleGuideCompletion = (guideId) => {
    setCompletedGuides(prev => {
      const exists = prev.includes(guideId);
      const updated = exists ? prev.filter(id => id !== guideId) : [...prev, guideId];
      // Try reporting to API in background if logged in
      axios.post('/api/progress/guide', { guideId, completed: !exists }).catch(() => {});
      return updated;
    });
  };

  const isGuideCompleted = (guideId) => completedGuides.includes(guideId);

  // Save quiz result
  const recordQuizResult = (categoryId, score, total) => {
    const percentage = Math.round((score / total) * 100);
    const newResult = {
      categoryId,
      score,
      total,
      percentage,
      completedAt: new Date().toISOString()
    };
    setQuizScores(prev => {
      const filtered = prev.filter(item => item.categoryId !== categoryId);
      return [...filtered, newResult];
    });
    axios.post('/api/quizzes/result', newResult).catch(() => {});
  };

  // Toggle library bookmark
  const toggleBookmark = (resourceId) => {
    setBookmarks(prev => {
      const exists = prev.includes(resourceId);
      return exists ? prev.filter(id => id !== resourceId) : [...prev, resourceId];
    });
  };

  const isBookmarked = (resourceId) => bookmarks.includes(resourceId);

  // Submit help request
  const submitHelpRequest = async (formData) => {
    const newId = `DS-REQ-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReq = {
      id: newId,
      topic: formData.topic || 'General',
      subject: formData.subject || formData.topic + ' Query',
      message: formData.message,
      studentName: formData.name || user?.name || 'Anonymous Student',
      rollNo: formData.rollNo || user?.roll_no || 'Pending Roll No',
      course: formData.course || user?.course || 'First Year Student',
      status: 'Pending',
      assignedTo: 'DLASC Volunteer Queue',
      createdAt: new Date().toISOString(),
      responseNote: null,
      attachmentName: formData.attachmentName || null,
    };

    setHelpRequests(prev => [newReq, ...prev]);

    try {
      await axios.post('/api/help-requests', newReq);
    } catch (err) {
      // Local fallback state is already populated
    }

    return { success: true, requestId: newId };
  };

  // Volunteer actions to update ticket status
  const updateTicketStatus = (ticketId, newStatus, responseNote = '', assignedVolunteer = '') => {
    setHelpRequests(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: newStatus,
          responseNote: responseNote || t.responseNote,
          assignedTo: assignedVolunteer || t.assignedTo || 'Assigned Volunteer',
        };
      }
      return t;
    }));
  };

  // Register for workshop
  const registerWorkshop = (workshopId) => {
    setRegisteredWorkshops(prev => {
      if (prev.includes(workshopId)) return prev;
      return [...prev, workshopId];
    });
    return true;
  };

  // Record skills assessment
  const saveAssessment = (type, scoresDict) => {
    const scores = Object.values(scoresDict);
    const totalScore = scores.reduce((sum, val) => sum + val, 0);
    const maxScore = scores.length * 4;
    const percentage = Math.round((totalScore / maxScore) * 100);

    const data = {
      date: new Date().toISOString(),
      scores: scoresDict,
      totalScore,
      maxScore,
      percentage
    };

    setAssessment(prev => ({
      ...prev,
      [type]: data
    }));
  };

  return (
    <ProgressContext.Provider
      value={{
        completedGuides,
        toggleGuideCompletion,
        isGuideCompleted,
        quizScores,
        recordQuizResult,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        helpRequests,
        submitHelpRequest,
        updateTicketStatus,
        registeredWorkshops,
        registerWorkshop,
        assessment,
        saveAssessment,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => useContext(ProgressContext);
