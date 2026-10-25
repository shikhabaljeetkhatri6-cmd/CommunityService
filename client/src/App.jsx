import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { ProgressProvider } from './context/ProgressContext';
import { Layout } from './components/Layout';

// Pages
import { Home } from './pages/Home';
import { Guides } from './pages/Guides';
import { GuideDetail } from './pages/GuideDetail';
import { PortalLmsGuide } from './pages/PortalLmsGuide';
import { OnlineFormsGuide } from './pages/OnlineFormsGuide';
import { DigitalLibrary } from './pages/DigitalLibrary';
import { ProductivityTools } from './pages/ProductivityTools';
import { CodingStarter } from './pages/CodingStarter';
import { DigitalSafety } from './pages/DigitalSafety';
import { QuizCenter } from './pages/QuizCenter';
import { StudentDashboard } from './pages/StudentDashboard';
import { Analytics } from './pages/Analytics';
import { HelpDesk } from './pages/HelpDesk';
import { Workshops } from './pages/Workshops';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Profile } from './pages/Profile';
import { VolunteerDashboard } from './pages/VolunteerDashboard';
import { SkillsAssessment } from './pages/SkillsAssessment';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <ProgressProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/guides" element={<Guides />} />
                  <Route path="/guides/portal-lms" element={<PortalLmsGuide />} />
                  <Route path="/guides/online-forms" element={<OnlineFormsGuide />} />
                  <Route path="/guides/:id" element={<GuideDetail />} />
                  <Route path="/library" element={<DigitalLibrary />} />
                  <Route path="/productivity" element={<ProductivityTools />} />
                  <Route path="/coding" element={<CodingStarter />} />
                  <Route path="/safety" element={<DigitalSafety />} />
                  <Route path="/quizzes" element={<QuizCenter />} />
                  <Route path="/dashboard" element={<StudentDashboard />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/help-desk" element={<HelpDesk />} />
                  <Route path="/workshops" element={<Workshops />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/volunteer" element={<VolunteerDashboard />} />
                  <Route path="/assessment" element={<SkillsAssessment />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </ProgressProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
