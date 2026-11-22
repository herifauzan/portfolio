import React, { useState, useEffect, useRef } from 'react';
import {
  Bot,
  Sparkles,
  Send,
  X,
  RotateCcw,
  Minimize2,
  Maximize2,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  MessageSquare,
  HelpCircle,
  Briefcase,
  Award,
  Calculator,
  Mail,
  FileText
} from 'lucide-react';
import { Language, ThemeMode } from '../types';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  source?: string;
  actionChips?: {
    label: string;
    actionType: 'scroll' | 'modal' | 'link';
    target: string;
  }[];
}

interface PortfolioAIChatbotProps {
  lang: Language;
  theme: ThemeMode;
  onNavigateToSection: (sectionId: string) => void;
  onOpenResumeModal: () => void;
}

export const PortfolioAIChatbot: React.FC<PortfolioAIChatbotProps> = ({
  lang,
  theme,
  onNavigateToSection,
  onOpenResumeModal,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasCopiedId, setHasCopiedId] = useState<string | null>(null);
  const [showNotificationBadge, setShowNotificationBadge] = useState<boolean>(true);

  // Initial welcome message
  const initialMessages: Message[] = [
    {
      id: 'welcome-msg',
      role: 'assistant',
      content:
        lang === 'id'
          ? `Halo! 👋 Saya **Heri AI Assistant**, asisten digital resmi portofolio **Ir. Heri Fauzan, S.T., M.M.**\n\nSaya siap menjawab segala pertanyaan Anda mengenai:\n- 🏛️ **18+ Proyek Arsitektur Enterprise** (Bank BUMN Tier-1, Bank Syariah Terbesar, BUMN Energi, Asuransi Global - *disamarkan sesuai NDA*)\n- 🏆 **13 Sertifikasi Resmi Cloud & Teknologi** (Azure Expert, CKA, GCP, AWS, TOGAF)\n- 💰 **FinOps & Penghematan Biaya Cloud** (15%–30% ROI)\n- 🛠️ **Keahlian Teknis** (Kubernetes, DevOps, .NET, Python, Go)\n- 💼 **Konsultasi, Pelatihan Korporat & Kontak**`
          : `Hello! 👋 I am **Heri AI Assistant**, the official digital portfolio guide for **Ir. Heri Fauzan, S.T., M.M.**\n\nI can assist you with details regarding:\n- 🏛️ **18+ Enterprise Architecture Projects** (Tier-1 State Bank, Major Islamic Bank, Energy SOE, Global Insurer - *anonymized per NDA*)\n- 🏆 **13 Official Cloud & Tech Certifications** (Azure Expert, CKA, GCP, AWS, TOGAF)\n- 💰 **FinOps & Cloud Cost Engineering** (15%–30% ROI)\n- 🛠️ **Technical Capabilities** (Kubernetes, DevOps, .NET, Python, Cloud)\n- 💼 **Consulting, Corporate Training & Hiring**`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actionChips: [
        { label: lang === 'id' ? '🏆 13 Sertifikasi' : '🏆 13 Certifications', actionType: 'scroll', target: 'sertifikasi' },
        { label: lang === 'id' ? '🏛️ Proyek Perbankan & BUMN' : '🏛️ Banking & SOE Projects', actionType: 'scroll', target: 'proyek' },
        { label: lang === 'id' ? '💰 Kalkulator FinOps' : '💰 FinOps Calculator', actionType: 'scroll', target: 'finops-calculator' },
        { label: lang === 'id' ? '📄 Lihat CV / Resume' : '📄 View Full CV', actionType: 'modal', target: 'resume' },
        { label: lang === 'id' ? '✉️ Hubungi Heri' : '✉️ Contact Heri', actionType: 'scroll', target: 'kontak' },
      ],
    },
  ];

  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
      inputRef.current?.focus();
    }
  }, [messages, isOpen, isMinimized]);

  // Suggested prompt chips
  const suggestedPrompts = [
    {
      id: 'certifs',
      icon: Award,
      text:
        lang === 'id'
          ? 'Apa saja 13 sertifikasi yang dimiliki Heri?'
          : 'What are the 13 certifications Heri holds?',
    },
    {
      id: 'projects',
      icon: Briefcase,
      text:
        lang === 'id'
          ? 'Ceritakan pengalaman proyek arsitektur perbankan enterprise Heri'
          : 'Tell me about Heri’s enterprise banking architecture projects',
    },
    {
      id: 'finops',
      icon: Calculator,
      text:
        lang === 'id'
          ? 'Bagaimana metode FinOps Heri dalam menghemat biaya cloud?'
          : 'How does Heri optimize cloud infrastructure costs with FinOps?',
    },
    {
      id: 'skills',
      icon: HelpCircle,
      text:
        lang === 'id'
          ? 'Apa saja keahlian Heri dalam Kubernetes dan DevOps?'
          : 'What is Heri’s expertise in Kubernetes and DevOps automation?',
    },
    {
      id: 'contact',
      icon: Mail,
      text:
        lang === 'id'
          ? 'Bagaimana cara berkonsultasi atau mengontrak Heri?'
          : 'How can I hire or consult with Heri Fauzan?',
    },
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    setShowNotificationBadge(false);
    const userMsgId = `user-${Date.now()}`;
    const userMessage: Message = {
      id: userMsgId,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Build conversation payload for backend
      const conversationHistory = messages.map((m) => ({
        role: m.role === 'user' ? ('user' as const) : ('model' as const),
        text: m.content,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          conversationHistory,
          lang,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      const replyText = data.reply || (lang === 'id' ? 'Maaf, terjadi kendala saat memproses jawaban.' : 'Sorry, an error occurred while processing the reply.');

      // Extract relevant quick action chips from context
      const chips = extractActionChips(replyText, lang);

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: data.source,
        actionChips: chips,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackReply =
        lang === 'id'
          ? `Heri Fauzan adalah **Trainer & Information Technology Consultant** dan **Lead Cloud Solutions Architect** dengan 8+ tahun pengalaman, 13 sertifikasi internasional, serta rekam jejak arsitektur di Bank BUMN Tier-1, Bank Syariah Terbesar, BUMN Energi Nasional, dan Asuransi Global (disamarkan sesuai NDA).\n\nSilakan langsung hubungi Heri via email: **heri_fauzan@outlook.com** / **herryfauzan@gmail.com** atau telusuri menu portofolio di website ini.`
          : `Heri Fauzan is a **Trainer & Information Technology Consultant** and **Lead Cloud Solutions Architect** with 8+ years of experience, 13 certifications, and architecture track record across Tier-1 Commercial Banks, Largest Islamic Bank, National Energy SOE, and Global Insurers (anonymized per NDA).\n\nFeel free to reach out directly via email at **heri_fauzan@outlook.com** / **herryfauzan@gmail.com** or browse the portfolio sections.`;

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: fallbackReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionChips: [
          { label: lang === 'id' ? '✉️ Hubungi Heri' : '✉️ Contact Heri', actionType: 'scroll', target: 'kontak' },
          { label: lang === 'id' ? '🏆 13 Sertifikasi' : '🏆 13 Certifications', actionType: 'scroll', target: 'sertifikasi' },
        ],
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper to extract navigation actions based on response content
  const extractActionChips = (text: string, currentLang: Language) => {
    const t = text.toLowerCase();
    const chips: { label: string; actionType: 'scroll' | 'modal' | 'link'; target: string }[] = [];

    if (t.includes('sertifikasi') || t.includes('certif') || t.includes('az-305') || t.includes('cka')) {
      chips.push({
        label: currentLang === 'id' ? '🏆 Buka Bagian Sertifikasi' : '🏆 View Certifications',
        actionType: 'scroll',
        target: 'sertifikasi',
      });
    }

    if (t.includes('perbankan') || t.includes('banking') || t.includes('proyek') || t.includes('project') || t.includes('bumn') || t.includes('enterprise')) {
      chips.push({
        label: currentLang === 'id' ? '🏛️ Telusuri Proyek Arsitektur' : '🏛️ Browse Projects',
        actionType: 'scroll',
        target: 'proyek',
      });
    }

    if (t.includes('finops') || t.includes('kalkulator') || t.includes('calculator') || t.includes('hemat') || t.includes('cost')) {
      chips.push({
        label: currentLang === 'id' ? '💰 Coba Kalkulator FinOps' : '💰 Try FinOps Calculator',
        actionType: 'scroll',
        target: 'finops-calculator',
      });
    }

    if (t.includes('kontak') || t.includes('contact') || t.includes('email') || t.includes('hire') || t.includes('konsultasi')) {
      chips.push({
        label: currentLang === 'id' ? '✉️ Form Kontak & Diskusi' : '✉️ Contact Form',
        actionType: 'scroll',
        target: 'kontak',
      });
    }

    if (t.includes('resume') || t.includes('cv')) {
      chips.push({
        label: currentLang === 'id' ? '📄 Pratinjau CV / Resume' : '📄 Preview Full CV',
        actionType: 'modal',
        target: 'resume',
      });
    }

    return chips.slice(0, 3);
  };

  const handleActionChipClick = (chip: { actionType: string; target: string }) => {
    if (chip.actionType === 'scroll') {
      onNavigateToSection(chip.target);
    } else if (chip.actionType === 'modal' && chip.target === 'resume') {
      onOpenResumeModal();
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setHasCopiedId(id);
    setTimeout(() => setHasCopiedId(null), 2000);
  };

  const handleResetChat = () => {
    setMessages(initialMessages);
  };

  // Formatter for markdown-like text
  const renderFormattedText = (content: string) => {
    const lines = content.split('\n');
    return (
      <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
        {lines.map((line, idx) => {
          if (!line.trim()) {
            return <div key={idx} className="h-1.5" />;
          }

          // Bullet point line
          if (line.startsWith('- ') || line.startsWith('* ')) {
            return (
              <div key={idx} className="flex items-start gap-1.5 pl-1">
                <span className="text-cyan-500 font-bold shrink-0 mt-0.5">•</span>
                <span>{renderInlineBoldAndLinks(line.substring(2))}</span>
              </div>
            );
          }

          // Numbered line
          if (/^\d+\.\s/.test(line)) {
            const match = line.match(/^(\d+\.)\s(.*)/);
            if (match) {
              return (
                <div key={idx} className="flex items-start gap-1.5 pl-1">
                  <span className="text-cyan-500 font-mono font-bold shrink-0">{match[1]}</span>
                  <span>{renderInlineBoldAndLinks(match[2])}</span>
                </div>
              );
            }
          }

          return <p key={idx}>{renderInlineBoldAndLinks(line)}</p>;
        })}
      </div>
    );
  };

  const renderInlineBoldAndLinks = (str: string) => {
    // Replace **bold** with <strong>
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-bold text-slate-900 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }

      // Check for markdown links [text](url)
      const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
      if (linkMatch) {
        return (
          <a
            key={i}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-500 hover:underline font-medium inline-flex items-center gap-0.5"
          >
            {linkMatch[1]}
            <ExternalLink className="w-3 h-3 inline" />
          </a>
        );
      }

      return part;
    });
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom Right) */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 group">
          {/* Tooltip Pill on Hover */}
          <div
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg border transition-all duration-300 pointer-events-none opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 ${
              theme === 'dark'
                ? 'bg-slate-900 text-slate-200 border-slate-700'
                : 'bg-white text-slate-800 border-slate-200 shadow-slate-300/50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-500 animate-pulse" />
            <span>{lang === 'id' ? 'Tanya AI Portofolio Heri' : 'Ask Heri’s AI Assistant'}</span>
          </div>

          <button
            id="chatbot-trigger-btn"
            onClick={() => {
              setIsOpen(true);
              setIsMinimized(false);
              setShowNotificationBadge(false);
            }}
            aria-label="Open AI Portfolio Chatbot"
            className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer border border-cyan-300/30"
          >
            {/* Glowing Ring Effect */}
            <div className="absolute inset-0 rounded-2xl bg-cyan-400/20 blur-md -z-10 animate-pulse" />

            <Bot className="w-7 h-7 text-white" />

            {/* Online Pulse Dot */}
            <span className="absolute top-1.5 right-1.5 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-slate-900" />
            </span>

            {showNotificationBadge && (
              <span className="absolute -top-2 -left-2 bg-amber-500 text-slate-950 font-black text-[10px] px-1.5 py-0.5 rounded-full border border-white dark:border-slate-900 shadow-md">
                AI
              </span>
            )}
          </button>
        </div>
      )}

      {/* Floating Chat Dialog Window */}
      {isOpen && (
        <div
          id="portfolio-chatbot-modal"
          className={`fixed z-50 transition-all duration-300 flex flex-col ${
            isMinimized
              ? 'bottom-6 right-6 w-80 sm:w-96 rounded-2xl shadow-2xl border'
              : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-2rem)] sm:w-[420px] md:w-[460px] h-[580px] max-h-[85vh] rounded-3xl shadow-2xl border'
          } ${
            theme === 'dark'
              ? 'bg-slate-950/95 border-slate-800 text-slate-100 backdrop-blur-xl shadow-cyan-500/10'
              : 'bg-white/95 border-slate-200 text-slate-900 backdrop-blur-xl shadow-2xl'
          }`}
        >
          {/* Window Header */}
          <div
            className={`px-4 py-3.5 rounded-t-3xl border-b flex items-center justify-between gap-2 shrink-0 ${
              theme === 'dark'
                ? 'bg-slate-900/80 border-slate-800'
                : 'bg-slate-50/90 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="relative p-2 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-sm">
                <Bot className="w-5 h-5" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-900 rounded-full" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-tight">
                    Heri AI Assistant
                  </h3>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
                    Gemini 3.7
                  </span>
                </div>
                <p className={`text-[11px] ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  {lang === 'id' ? 'Pemandu Portofolio & Konsultan TI' : 'Portfolio Guide & Tech Consultant'}
                </p>
              </div>
            </div>

            {/* Window Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={handleResetChat}
                title={lang === 'id' ? 'Reset percakapan' : 'Reset chat'}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? 'Perbesar' : 'Kecilkan'}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors cursor-pointer"
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setIsOpen(false)}
                title={lang === 'id' ? 'Tutup chatbot' : 'Close chatbot'}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Body (if not minimized) */}
          {!isMinimized && (
            <>
              {/* Message History List */}
              <div
                className="flex-1 overflow-y-auto p-4 space-y-4 text-sm"
                id="chatbot-messages-container"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] p-3.5 rounded-2xl relative group ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-xs shadow-md shadow-cyan-600/20'
                          : theme === 'dark'
                          ? 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-bl-xs shadow-xs'
                          : 'bg-slate-100 border border-slate-200/80 text-slate-900 rounded-bl-xs shadow-xs'
                      }`}
                    >
                      {/* Message Content */}
                      {renderFormattedText(msg.content)}

                      {/* Action Chips if any */}
                      {msg.actionChips && msg.actionChips.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-slate-200/40 dark:border-slate-800 flex flex-wrap gap-1.5">
                          {msg.actionChips.map((chip, cIdx) => (
                            <button
                              key={cIdx}
                              onClick={() => handleActionChipClick(chip)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all cursor-pointer"
                            >
                              <span>{chip.label}</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Message Footer: Timestamp & Copy */}
                      <div
                        className={`flex items-center justify-between gap-2 mt-2 pt-1 text-[10px] ${
                          msg.role === 'user' ? 'text-white/70' : 'text-slate-400'
                        }`}
                      >
                        <span>{msg.timestamp}</span>

                        <button
                          onClick={() => handleCopyMessage(msg.id, msg.content)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 hover:text-cyan-400 cursor-pointer"
                          title={lang === 'id' ? 'Salin teks' : 'Copy message'}
                        >
                          {hasCopiedId === msg.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Loading / Typing indicator */}
                {isLoading && (
                  <div className="flex items-start gap-2">
                    <div
                      className={`p-3 rounded-2xl rounded-bl-xs border flex items-center gap-1.5 ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-800 text-slate-300'
                          : 'bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      <div className="w-2 h-2 rounded-full bg-cyan-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                      <span className="text-xs text-slate-400 ml-1.5 font-medium">
                        {lang === 'id' ? 'Heri AI sedang berpikir...' : 'Heri AI is thinking...'}
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Starter Prompt Suggestion Pills */}
              {messages.length <= 2 && (
                <div className="px-4 py-2 border-t border-slate-200/50 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40 shrink-0">
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 mb-1.5">
                    <Sparkles className="w-3 h-3 text-cyan-500" />
                    <span>{lang === 'id' ? 'Pertanyaan Populer:' : 'Quick Questions:'}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                    {suggestedPrompts.map((p) => {
                      const Icon = p.icon;
                      return (
                        <button
                          key={p.id}
                          onClick={() => handleSendMessage(p.text)}
                          className={`text-left text-[11px] px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer ${
                            theme === 'dark'
                              ? 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-cyan-500/50 hover:bg-slate-800'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-500/50 hover:bg-slate-50 shadow-2xs'
                          }`}
                        >
                          <Icon className="w-3 h-3 text-cyan-500 shrink-0" />
                          <span className="truncate max-w-[200px] sm:max-w-[260px]">{p.text}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Chat Input Bar */}
              <div
                className={`p-3 border-t rounded-b-3xl shrink-0 ${
                  theme === 'dark' ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder={
                      lang === 'id'
                        ? 'Tanya tentang proyek, sertifikasi, FinOps Heri...'
                        : 'Ask about Heri’s projects, certs, FinOps...'
                    }
                    className={`flex-1 px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border transition-all outline-hidden ${
                      theme === 'dark'
                        ? 'bg-slate-950 border-slate-800 text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                    }`}
                  />

                  <button
                    type="submit"
                    disabled={!inputMessage.trim() || isLoading}
                    className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                      inputMessage.trim() && !isLoading
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 hover:scale-105 active:scale-95'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                    }`}
                    title={lang === 'id' ? 'Kirim pesan' : 'Send message'}
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

                <div className="flex items-center justify-between mt-1.5 px-1 text-[10px] text-slate-400">
                  <span>Gemini 3.7 Flash Engine</span>
                  <span>Enter ↵ untuk kirim</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};
