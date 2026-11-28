import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientTrustBar } from './components/ClientTrustBar';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { CostEngineeringCalculator } from './components/CostEngineeringCalculator';
import { CertificationsPublications } from './components/CertificationsPublications';
import { ContactSection } from './components/ContactSection';
import { ResumePreviewModal } from './components/ResumePreviewModal';
import { ProjectModal } from './components/ProjectModal';
import { Footer } from './components/Footer';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { BackToTopFloatingButton } from './components/BackToTopFloatingButton';
import { PortfolioAIChatbot } from './components/PortfolioAIChatbot';
import { CommandPalette } from './components/CommandPalette';
import { ToastProvider, useToast } from './components/Toast';
import { useDocumentMetadata } from './hooks/useDocumentMetadata';
import { Language, ThemeMode, Project } from './types';

function PortfolioApp({
  theme,
  setTheme
}: {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
}) {
  const [lang, setLang] = useState<Language>('id');
  const [activeSection, setActiveSection] = useState<string>('tentang');
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [paletteSelectedProject, setPaletteSelectedProject] = useState<Project | null>(null);

  const { showToast } = useToast();

  // Dynamically update document title, description, OG meta tags, and accessibility announcer
  useDocumentMetadata(activeSection, lang);

  // Sync dark class on root document
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  // Global keyboard shortcut for Command Palette (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Observer to track active section for nav highlighting
  useEffect(() => {
    const sections = ['tentang', 'proyek', 'pengalaman', 'keahlian', 'finops-calculator', 'sertifikasi', 'kontak'];
    const handleScroll = () => {
      const scrollY = window.scrollY;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop - 120;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const topOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      {/* Top Reading Progress Bar */}
      <ReadingProgressBar theme={theme} />

      {/* Sticky Navigation Bar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        activeSection={activeSection}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* Main Content Area */}
      <main>
        {/* 1. Hero & Executive Summary with Architecture Cockpit */}
        <Hero
          lang={lang}
          theme={theme}
          onExploreProjects={() => scrollToSection('proyek')}
          onOpenContact={() => scrollToSection('kontak')}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        {/* Client Trust & Enterprise Track Record Bar */}
        <ClientTrustBar lang={lang} theme={theme} />

        {/* 2. Featured Projects & Architecture Case Studies */}
        <ProjectsSection lang={lang} theme={theme} />

        {/* 3. Professional Work Experience & Career Timeline */}
        <ExperienceSection lang={lang} theme={theme} />

        {/* 4. Technical Skills & Languages Grid */}
        <SkillsSection lang={lang} theme={theme} />

        {/* 5. FinOps & Cloud Cost Optimization Estimator Tool */}
        <CostEngineeringCalculator
          lang={lang}
          theme={theme}
          onContactClick={() => scrollToSection('kontak')}
          onShowToast={showToast}
        />

        {/* 6. Certifications, Publications & Education Background */}
        <CertificationsPublications lang={lang} theme={theme} />

        {/* 7. Contact & Consultation Inquiry */}
        <ContactSection lang={lang} theme={theme} />
      </main>

      {/* Footer */}
      <Footer lang={lang} theme={theme} />

      {/* Floating Back to Top Action Button */}
      <BackToTopFloatingButton lang={lang} theme={theme} />

      {/* Interactive AI Portfolio Chatbot (Gemini + Local Knowledge Engine) */}
      <PortfolioAIChatbot
        lang={lang}
        theme={theme}
        onNavigateToSection={scrollToSection}
        onOpenResumeModal={() => setIsResumeOpen(true)}
      />

      {/* Full Resume / CV Modal */}
      <ResumePreviewModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        lang={lang}
        theme={theme}
      />

      {/* Global Command Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        onNavigate={scrollToSection}
        onOpenResume={() => setIsResumeOpen(true)}
        onSelectProject={(proj) => setPaletteSelectedProject(proj)}
        onShowToast={showToast}
      />

      {/* Modal for Project Selected via Command Palette */}
      {paletteSelectedProject && (
        <ProjectModal
          project={paletteSelectedProject}
          isOpen={Boolean(paletteSelectedProject)}
          onClose={() => setPaletteSelectedProject(null)}
          lang={lang}
          theme={theme}
        />
      )}
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}>
      <ToastProvider theme={theme}>
        <PortfolioApp theme={theme} setTheme={setTheme} />
      </ToastProvider>
    </MotionConfig>
  );
}
