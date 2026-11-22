import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Command,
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
  X,
  ExternalLink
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
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Global keydown handler for Escape & Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Command items
  const navigationActions = [
    {
      id: 'nav-tentang',
      category: lang === 'id' ? 'Navigasi Halaman' : 'Page Navigation',
      title: lang === 'id' ? 'Tentang & Profil Eksekutif' : 'About & Executive Profile',
      subtitle: '#tentang',
      icon: Terminal,
      action: () => { onNavigate('tentang'); onClose(); }
    },
    {
      id: 'nav-proyek',
      category: lang === 'id' ? 'Navigasi Halaman' : 'Page Navigation',
      title: lang === 'id' ? 'Portofolio Proyek & Studi Kasus' : 'Portfolio Projects & Case Studies',
      subtitle: '#proyek (18+ Enterprise Projects)',
      icon: Layers,
      action: () => { onNavigate('proyek'); onClose(); }
    },
    {
      id: 'nav-pengalaman',
      category: lang === 'id' ? 'Navigasi Halaman' : 'Page Navigation',
      title: lang === 'id' ? 'Riwayat Karir & Pengalaman Kerja' : 'Career History & Experience',
      subtitle: '#pengalaman (Accenture, Indika, dll)',
      icon: Briefcase,
      action: () => { onNavigate('pengalaman'); onClose(); }
    },
    {
      id: 'nav-keahlian',
      category: lang === 'id' ? 'Navigasi Halaman' : 'Page Navigation',
      title: lang === 'id' ? 'Keahlian Teknis & Bahasa Pemrograman' : 'Technical Skills & Architecture Stack',
      subtitle: '#keahlian (Azure, AWS, K8s, DevOps)',
      icon: Terminal,
      action: () => { onNavigate('keahlian'); onClose(); }
    },
    {
      id: 'nav-finops',
      category: lang === 'id' ? 'Navigasi Halaman' : 'Page Navigation',
      title: lang === 'id' ? 'Kalkulator Optimasi FinOps Cloud' : 'Cloud FinOps Cost Estimator',
      subtitle: '#finops-calculator (Simulasi 15-28% Hemat)',
      icon: Calculator,
      action: () => { onNavigate('finops-calculator'); onClose(); }
    },
    {
      id: 'nav-sertifikasi',
      category: lang === 'id' ? 'Navigasi Halaman' : 'Page Navigation',
      title: lang === 'id' ? '13 Sertifikasi Resmi & Publikasi Buku' : '13 Official Certifications & Book',
      subtitle: '#sertifikasi (Azure Expert, CKA, TOGAF)',
      icon: Award,
      action: () => { onNavigate('sertifikasi'); onClose(); }
    },
    {
      id: 'nav-kontak',
      category: lang === 'id' ? 'Navigasi Halaman' : 'Page Navigation',
      title: lang === 'id' ? 'Kontak & Formulir Konsultasi' : 'Contact & Consultation Form',
      subtitle: '#kontak',
      icon: Mail,
      action: () => { onNavigate('kontak'); onClose(); }
    }
  ];

  const quickActions = [
    {
      id: 'action-resume',
      category: lang === 'id' ? 'Aksi Cepat' : 'Quick Actions',
      title: lang === 'id' ? 'Buka CV / Resume Resmi' : 'View Official CV / Resume',
      subtitle: 'PDF Preview & Print',
      icon: FileText,
      action: () => { onOpenResume(); onClose(); }
    },
    {
      id: 'action-chatbot',
      category: lang === 'id' ? 'Aksi Cepat' : 'Quick Actions',
      title: lang === 'id' ? 'Tanya Heri AI Assistant' : 'Ask Heri AI Assistant',
      subtitle: 'Powered by Gemini AI',
      icon: Bot,
      action: () => { if (onOpenChatbot) onOpenChatbot(); onClose(); }
    },
    {
      id: 'action-copy-email',
      category: lang === 'id' ? 'Aksi Cepat' : 'Quick Actions',
      title: lang === 'id' ? 'Salin Email Heri Fauzan' : 'Copy Email Address',
      subtitle: personalInfo.email,
      icon: Mail,
      action: () => {
        navigator.clipboard.writeText(personalInfo.email);
        onShowToast(lang === 'id' ? 'Email berhasil disalin ke clipboard!' : 'Email copied to clipboard!');
        onClose();
      }
    },
    {
      id: 'action-toggle-theme',
      category: lang === 'id' ? 'Preferensi' : 'Preferences',
      title: theme === 'dark' ? (lang === 'id' ? 'Ganti ke Mode Terang' : 'Switch to Light Mode') : (lang === 'id' ? 'Ganti ke Mode Gelap' : 'Switch to Dark Mode'),
      subtitle: theme === 'dark' ? 'Light Theme' : 'Dark Theme',
      icon: theme === 'dark' ? Sun : Moon,
      action: () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
        onClose();
      }
    },
    {
      id: 'action-toggle-lang',
      category: lang === 'id' ? 'Preferensi' : 'Preferences',
      title: lang === 'id' ? 'Switch Language to English' : 'Ganti Bahasa ke Indonesia',
      subtitle: lang === 'id' ? 'Bilingual Portfolio (EN)' : 'Portofolio Dwibahasa (ID)',
      icon: Globe,
      action: () => {
        setLang(lang === 'id' ? 'en' : 'id');
        onClose();
      }
    }
  ];

  // Project search items
  const projectActions = projectsData.map((project) => ({
    id: `project-${project.id}`,
    category: lang === 'id' ? 'Proyek & Arsitektur' : 'Projects & Architecture',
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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-150"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden transition-all duration-200 animate-in zoom-in-95 ${
          theme === 'dark'
            ? 'bg-slate-900 border-slate-700/80 text-slate-100 shadow-cyan-950/30'
            : 'bg-white border-slate-300 text-slate-900 shadow-2xl'
        }`}
      >
        {/* Search Input Bar */}
        <div className={`flex items-center gap-3 px-4 py-3.5 border-b ${
          theme === 'dark' ? 'border-slate-800 bg-slate-950/50' : 'border-slate-200 bg-slate-50'
        }`}>
          <Search className={`w-5 h-5 shrink-0 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder={
              lang === 'id'
                ? 'Cari proyek, navigasi, atau tindakan (ketik apa saja)...'
                : 'Type a command, search project, or jump to section...'
            }
            className="w-full bg-transparent text-sm sm:text-base font-medium focus:outline-none placeholder:text-slate-400"
          />
          <kbd
            className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-xs font-mono font-semibold rounded border ${
              theme === 'dark'
                ? 'bg-slate-800 border-slate-700 text-slate-400'
                : 'bg-slate-200 border-slate-300 text-slate-600'
            }`}
          >
            ESC
          </kbd>
          <button
            onClick={onClose}
            className="sm:hidden p-1 text-slate-400 hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div
          ref={listRef}
          className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-transparent"
        >
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-sm">
              {lang === 'id' ? 'Tidak ada hasil yang ditemukan untuk ' : 'No results found for '}
              <span className="font-semibold text-cyan-400">"{query}"</span>
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const isSelected = index === selectedIndex;
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all duration-150 ${
                    isSelected
                      ? theme === 'dark'
                        ? 'bg-cyan-500/15 border border-cyan-500/30 text-white'
                        : 'bg-cyan-50 border border-cyan-200 text-cyan-950'
                      : 'hover:bg-slate-800/40 text-slate-300 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-lg shrink-0 ${
                        isSelected
                          ? 'bg-cyan-500 text-slate-950'
                          : theme === 'dark'
                          ? 'bg-slate-800 text-cyan-400'
                          : 'bg-slate-100 text-cyan-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-semibold truncate">
                        {item.title}
                      </div>
                      <div
                        className={`text-xs truncate ${
                          isSelected
                            ? theme === 'dark' ? 'text-cyan-200/80' : 'text-cyan-800'
                            : 'text-slate-400'
                        }`}
                      >
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span
                      className={`text-2xs font-semibold px-2 py-0.5 rounded-full ${
                        theme === 'dark'
                          ? 'bg-slate-800 text-slate-400'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {item.category}
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        isSelected ? 'translate-x-0.5 text-cyan-400' : 'opacity-0'
                      }`}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div
          className={`flex items-center justify-between px-4 py-2.5 border-t text-xs ${
            theme === 'dark'
              ? 'border-slate-800/80 bg-slate-950/70 text-slate-400'
              : 'border-slate-200 bg-slate-50 text-slate-500'
          }`}
        >
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 font-mono text-2xs rounded bg-slate-800 text-slate-300">↑↓</kbd>
              {lang === 'id' ? 'Navigasi' : 'Navigate'}
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 font-mono text-2xs rounded bg-slate-800 text-slate-300">↵</kbd>
              {lang === 'id' ? 'Pilih' : 'Select'}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-medium text-cyan-400">Ir. Heri Fauzan</span>
            <span>• IT Consultant</span>
          </div>
        </div>
      </div>
    </div>
  );
};
