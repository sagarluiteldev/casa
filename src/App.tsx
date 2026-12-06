import React from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CursorProvider } from './context/CursorContext';
import { TransitionProvider } from './context/TransitionContext';
import { useLenis } from './hooks/useLenis';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { PageTransition } from './components/PageTransition';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { JournalPage } from './pages/JournalPage';
import { ArticlePage } from './pages/ArticlePage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

const AppShell: React.FC = () => {
  const location = useLocation();
  useLenis(location.pathname);

  return (
    <TransitionProvider>
      <Preloader />
      <CustomCursor />
      <PageTransition />
      <Header />

      {/* Main Content Wrapper sits above the Fixed Curtain-Reveal Footer on desktop */}
      <main className="relative z-10 bg-[#edf5fc] md:mb-[100svh] rounded-b-[24px] md:rounded-b-[28px] shadow-[0_30px_80px_rgba(8,7,8,0.45)]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/destinations" element={<WorkPage />} />
          <Route path="/destinations/:slug" element={<CaseStudyPage />} />
          <Route path="/experiences" element={<ServicesPage />} />
          <Route path="/experiences/:slug" element={<ServiceDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<ArticlePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

          {/* Clean route aliases */}
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/blog" element={<JournalPage />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />
    </TransitionProvider>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <CursorProvider>
        <AppShell />
      </CursorProvider>
    </BrowserRouter>
  );
};

export default App;
