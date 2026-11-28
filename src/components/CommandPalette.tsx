import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  ArrowRight,
  FileText,
  Sun,
  Moon,
  Globe,
  Mail,
  Bot,
  Layers,
  Briefcase,
  Award,
  Calculator,
  Terminal,
  X
} from 'lucide-react';
import { projectsData, personalInfo } from '../data/portfolioData';
import { Language, ThemeMode, Project } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
  onOpenChatbot?: () => void;
  onSelectProject?: (project: Project) => void;
  onShowToast: (msg: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  lang,
  setLang,
  theme,
  setTheme,
  onNavigate,
  onOpenResume,
  onOpenChatbot,
  onSelectProject,
  onShowToast
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const navigationActions = [
    {
      id: 'nav-tentang',
      category: lang === 'id' ? 'Navigasi' : 'Navigation',
      title: lang === 'id' ? 'Tentang & profil' : 'About & profile',
      subtitle: '#tentang',
      icon: Terminal,
      action: () => { onNavigate('tentang'); onClose(); }
    },
    {
      id: 'nav-proyek',
      category: lang === 'id' ? 'Navigasi' : 'Navigation',
      title: lang === 'id' ? 'Proyek & studi kasus' : 'Projects & case studies',
      subtitle: '18+ enterprise projects',
      icon: Layers,
      action: () => { onNavigate('proyek'); onClose(); }
    },
    {
      id: 'nav-pengalaman',
      category: lang === 'id' ? 'Navigasi' : 'Navigation',
      title: lang === 'id' ? 'Pengalaman kerja' : 'Work experience',
      subtitle: 'Accenture, eComindo, WGS',
      icon: Briefcase,
      action: () => { onNavigate('pengalaman'); onClose(); }
    },
    {
      id: 'nav-keahlian',
      category: lang === 'id' ? 'Navigasi' : 'Navigation',
      title: lang === 'id' ? 'Keahlian teknis' : 'Technical skills',
      subtitle: 'Azure, AWS, Kubernetes, DevOps',
      icon: Terminal,
      action: () => { onNavigate('keahlian'); onClose(); }
    },
    {
      id: 'nav-finops',
      category: lang === 'id' ? 'Navigasi' : 'Navigation',
      title: lang === 'id' ? 'Kalkulator FinOps' : 'FinOps cost estimator',
      subtitle: '15-28% cost reduction model',
      icon: Calculator,
      action: () => { onNavigate('finops-calculator'); onClose(); }
    },
    {
      id: 'nav-sertifikasi',
      category: lang === 'id' ? 'Navigasi' : 'Navigation',
      title: lang === 'id' ? 'Sertifikasi & publikasi' : 'Certifications & books',
      subtitle: '13 verified credentials',
      icon: Award,
      action: () => { onNavigate('sertifikasi'); onClose(); }
    },
    {
      id: 'nav-kontak',
      category: lang === 'id' ? 'Navigasi' : 'Navigation',
      title: lang === 'id' ? 'Kontak & konsultasi' : 'Contact & consultation',
      subtitle: '#kontak',
      icon: Mail,
      action: () => { onNavigate('kontak'); onClose(); }
    }
  ];

  const quickActions = [
    {
      id: 'action-resume',
      category: lang === 'id' ? 'Aksi' : 'Actions',
      title: lang === 'id' ? 'Buka CV / Resume' : 'View CV / Resume',
      subtitle: 'Preview & print PDF',
      icon: FileText,
      action: () => { onOpenResume(); onClose(); }
    },
    ...(onOpenChatbot
      ? [{
          id: 'action-chatbot',
          category: lang === 'id' ? 'Aksi' : 'Actions',
          title: lang === 'id' ? 'Buka Heri AI Assistant' : 'Open Heri AI Assistant',
          subtitle: 'Interactive portfolio guide',
          icon: Bot,
          action: () => { onOpenChatbot(); onClose(); }
        }]
      : []),
    {
      id: 'action-copy-email',
      category: lang === 'id' ? 'Aksi' : 'Actions',
      title: lang === 'id' ? 'Salin alamat email' : 'Copy email address',
      subtitle: personalInfo.email,
      icon: Mail,
      action: () => {
        navigator.clipboard.writeText(personalInfo.email);
        onShowToast(lang === 'id' ? 'Email disalin ke clipboard' : 'Email copied to clipboard');
        onClose();
      }
    },
    {
      id: 'action-toggle-theme',
      category: lang === 'id' ? 'Preferensi' : 'Preferences',
      title: theme === 'dark' ? (lang === 'id' ? 'Mode terang' : 'Switch to light theme') : (lang === 'id' ? 'Mode gelap' : 'Switch to dark theme'),
      subtitle: theme === 'dark' ? 'Light theme' : 'Dark theme',
      icon: theme === 'dark' ? Sun : Moon,
      action: () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
        onClose();
      }
    },
    {
      id: 'action-toggle-lang',
      category: lang === 'id' ? 'Preferensi' : 'Preferences',
      title: lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia',
      subtitle: lang === 'id' ? 'English (EN)' : 'Indonesia (ID)',
      icon: Globe,
      action: () => {
        setLang(lang === 'id' ? 'en' : 'id');
        onClose();
      }
    }
  ];

  const projectActions = projectsData.map((project) => ({
    id: `project-${project.id}`,
    category: lang === 'id' ? 'Proyek' : 'Projects',
    title: lang === 'id' ? project.title : project.titleEn,
    subtitle: `${project.clientOrOrg} • ${project.categoryLabel[lang]}`,
    icon: Layers,
    action: () => {
      if (onSelectProject) {
        onSelectProject(project);
      } else {
        onNavigate('proyek');
      }
      onClose();
    }
  }));

  const allItems = [...quickActions, ...navigationActions, ...projectActions];

  const filteredItems = query.trim()
    ? allItems.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      )
    : allItems;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    }
  };

  /* Keyboard-triggered command palette opens/closes instantaneously with zero animation */
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-3 sm:px-4 bg-slate-950/70 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className={`relative w-full max-w-2xl rounded-xl border shadow-2xl overflow-hidden ${
          theme === 'dark'
            ? 'bg-[#0e121a] border-white/[0.12] text-slate-100'
            : 'bg-white border-slate-300 text-slate-900'
        }`}
      >
        <div
          className={`flex items-center gap-3 px-4 py-3 border-b ${
            theme === 'dark' ? 'border-white/[0.08] bg-[#0b0e14]' : 'border-slate-200 bg-slate-50'
          }`}
        >
          <Search className={`w-4 h-4 shrink-0 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'}`} strokeWidth={1.75} />
          <input
            ref={inputRef}
            type="text"
            aria-label={lang === 'id' ? 'Cari perintah atau proyek' : 'Search commands or projects'}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder={lang === 'id' ? 'Cari proyek, navigasi, atau aksi' : 'Search projects, sections, or actions'}
            className="w-full bg-transparent text-sm font-medium focus:outline-none placeholder:text-slate-400"
          />
          <kbd
            className={`hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-mono rounded border ${
              theme === 'dark'
                ? 'bg-[#090b10] border-white/[0.1] text-slate-400'
                : 'bg-white border-slate-300 text-slate-600'
            }`}
          >
            ESC
          </kbd>
          <button
            onClick={onClose}
            aria-label="Close command palette"
            className="sm:hidden h-10 w-10 flex items-center justify-center text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="max-h-[60dvh] overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="py-10 text-center text-slate-400 text-sm">
              {lang === 'id' ? 'Tidak ada hasil untuk ' : 'No results for '}
              <span className="font-medium text-cyan-400">"{query}"</span>
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const isSelected = index === selectedIndex;
              const Icon = item.icon;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full text-left flex items-center justify-between px-3.5 py-2.5 rounded-lg cursor-pointer border ${
                    isSelected
                      ? theme === 'dark'
                        ? 'bg-[#161c28] border-white/[0.1] text-white'
                        : 'bg-slate-100 border-slate-200 text-slate-900'
                      : 'border-transparent text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-cyan-400' : 'text-slate-400'
                      }`}
                      strokeWidth={1.75}
                    />
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-medium truncate">{item.title}</div>
                      <div className="text-xs truncate text-slate-400">{item.subtitle}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span className="font-mono text-[11px] text-slate-400">{item.category}</span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-400 opacity-100' : 'opacity-0'}`}
                      strokeWidth={1.75}
                    />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div
          className={`flex items-center justify-between px-4 py-2.5 border-t text-xs font-mono ${
            theme === 'dark' ? 'border-white/[0.08] bg-[#0b0e14] text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-500'
          }`}
        >
          <div className="flex items-center gap-4">
            <span>↑↓ {lang === 'id' ? 'Navigasi' : 'Navigate'}</span>
            <span>↵ {lang === 'id' ? 'Pilih' : 'Select'}</span>
          </div>
          <span>Ir. Heri Fauzan</span>
        </div>
      </div>
    </div>
  );
};
