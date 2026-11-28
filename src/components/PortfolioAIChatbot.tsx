import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Bot,
  Send,
  X,
  RotateCcw,
  Minimize2,
  Maximize2,
  Copy,
  Check,
  ExternalLink,
  HelpCircle,
  Briefcase,
  Award,
  Calculator,
  Mail,
  FileText,
  Layers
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
  onOpenResumeModal
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasCopiedId, setHasCopiedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const buildWelcomeMessage = (currentLang: Language): Message => ({
    id: 'welcome-msg',
    role: 'assistant',
    content:
      currentLang === 'id'
        ? `Asisten Portofolio **Ir. Heri Fauzan, S.T., M.M.**\n\nSilakan tanyakan topik berikut:\n- **18+ Proyek Arsitektur Enterprise** (Bank BUMN Tier-1, Bank Syariah, BUMN Energi, Asuransi Global - *disamarkan sesuai NDA*)\n- **13 Sertifikasi Cloud & Teknologi** (Azure Expert, CKA, GCP PCA, AWS SAA)\n- **FinOps & Optimasi Biaya Cloud** (15%–28% efisiensi)\n- **Keahlian Teknis** (Kubernetes, DevOps, .NET, Python, Go)\n- **Konsultasi, Pelatihan Korporat & Kontak**`
        : `Portfolio Assistant for **Ir. Heri Fauzan, S.T., M.M.**\n\nAsk me about:\n- **18+ Enterprise Architecture Projects** (Tier-1 State Bank, Islamic Bank, Energy SOE, Global Insurer - *anonymized per NDA*)\n- **13 Official Cloud Certifications** (Azure Expert, CKA, GCP PCA, AWS SAA)\n- **FinOps & Cloud Cost Engineering** (15%–28% savings)\n- **Technical Stack** (Kubernetes, DevOps, .NET, Python, Go)\n- **Consulting, Corporate Training & Contact**`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    actionChips: [
      { label: currentLang === 'id' ? '13 Sertifikasi' : '13 Certifications', actionType: 'scroll', target: 'sertifikasi' },
      { label: currentLang === 'id' ? 'Proyek Enterprise' : 'Enterprise Projects', actionType: 'scroll', target: 'proyek' },
      { label: currentLang === 'id' ? 'Kalkulator FinOps' : 'FinOps Calculator', actionType: 'scroll', target: 'finops-calculator' },
      { label: currentLang === 'id' ? 'Ringkasan CV' : 'View CV', actionType: 'modal', target: 'resume' },
      { label: currentLang === 'id' ? 'Kontak Heri' : 'Contact Heri', actionType: 'scroll', target: 'kontak' }
    ]
  });

  const [messages, setMessages] = useState<Message[]>([buildWelcomeMessage(lang)]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome-msg') {
        return [buildWelcomeMessage(lang)];
      }
      return prev;
    });
  }, [lang]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
      inputRef.current?.focus();
    }
  }, [messages, isOpen, isMinimized]);

  const suggestedPrompts = [
    {
      id: 'certifs',
      icon: Award,
      text: lang === 'id' ? 'Apa saja 13 sertifikasi yang dimiliki Heri?' : 'What are the 13 certifications Heri holds?'
    },
    {
      id: 'projects',
      icon: Briefcase,
      text: lang === 'id' ? 'Ceritakan proyek arsitektur perbankan enterprise Heri' : 'Tell me about Heri banking architecture projects'
    },
    {
      id: 'finops',
      icon: Calculator,
      text: lang === 'id' ? 'Bagaimana metode FinOps dalam menghemat biaya cloud?' : 'How does Heri optimize cloud costs with FinOps?'
    },
    {
      id: 'skills',
      icon: HelpCircle,
      text: lang === 'id' ? 'Apa keahlian Heri di Kubernetes dan DevOps?' : 'What is Heri expertise in Kubernetes and DevOps?'
    },
    {
      id: 'contact',
      icon: Mail,
      text: lang === 'id' ? 'Bagaimana cara menghubungi Heri untuk konsultasi?' : 'How can I consult with Heri Fauzan?'
    }
  ];

  const extractActionChips = (text: string, currentLang: Language) => {
    const t = text.toLowerCase();
    const chips: { label: string; actionType: 'scroll' | 'modal' | 'link'; target: string }[] = [];

    if (t.includes('sertifikasi') || t.includes('certif') || t.includes('az-305') || t.includes('cka')) {
      chips.push({
        label: currentLang === 'id' ? 'Buka Sertifikasi' : 'View Certifications',
        actionType: 'scroll',
        target: 'sertifikasi'
      });
    }
    if (t.includes('perbankan') || t.includes('banking') || t.includes('proyek') || t.includes('project') || t.includes('bumn') || t.includes('enterprise')) {
      chips.push({
        label: currentLang === 'id' ? 'Telusuri Proyek' : 'Browse Projects',
        actionType: 'scroll',
        target: 'proyek'
      });
    }
    if (t.includes('finops') || t.includes('kalkulator') || t.includes('calculator') || t.includes('hemat') || t.includes('cost')) {
      chips.push({
        label: currentLang === 'id' ? 'Kalkulator FinOps' : 'FinOps Calculator',
        actionType: 'scroll',
        target: 'finops-calculator'
      });
    }
    if (t.includes('kontak') || t.includes('contact') || t.includes('email') || t.includes('hire') || t.includes('konsultasi')) {
      chips.push({
        label: currentLang === 'id' ? 'Form Kontak' : 'Contact Form',
        actionType: 'scroll',
        target: 'kontak'
      });
    }
    if (t.includes('resume') || t.includes('cv')) {
      chips.push({
        label: currentLang === 'id' ? 'Pratinjau CV' : 'Preview CV',
        actionType: 'modal',
        target: 'resume'
      });
    }

    return chips.slice(0, 3);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const conversationHistory = messages.map((m) => ({
        role: m.role === 'user' ? ('user' as const) : ('model' as const),
        text: m.content
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          conversationHistory,
          lang
        })
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      const replyText =
        data.reply ||
        (lang === 'id' ? 'Maaf, terjadi kendala saat memproses jawaban.' : 'Sorry, unable to process the reply.');

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: data.source,
        actionChips: extractActionChips(replyText, lang)
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackReply =
        lang === 'id'
          ? `Heri Fauzan adalah **Trainer & Information Technology Consultant** dan **Lead Cloud Solutions Architect** dengan 8+ tahun pengalaman, 13 sertifikasi internasional, serta rekam jejak arsitektur di Bank BUMN Tier-1, Bank Syariah Terbesar, BUMN Energi Nasional, dan Asuransi Global (disamarkan sesuai NDA).\n\nHubungi Heri via email: **heri_fauzan@outlook.com** / **herryfauzan@gmail.com** atau telusuri menu portofolio.`
          : `Heri Fauzan is a **Trainer & Information Technology Consultant** and **Lead Cloud Solutions Architect** with 8+ years of experience, 13 certifications, and track record across Tier-1 Commercial Banks, Largest Islamic Bank, National Energy SOE, and Global Insurers (anonymized per NDA).\n\nReach out directly at **heri_fauzan@outlook.com** / **herryfauzan@gmail.com** or browse the portfolio sections.`;

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: fallbackReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actionChips: [
            { label: lang === 'id' ? 'Kontak Heri' : 'Contact Heri', actionType: 'scroll', target: 'kontak' },
            { label: lang === 'id' ? '13 Sertifikasi' : '13 Certifications', actionType: 'scroll', target: 'sertifikasi' }
          ]
        }
      ]);
    } finally {
      setIsLoading(false);
    }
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
    setTimeout(() => setHasCopiedId(null), 1800);
  };

  const handleResetChat = () => {
    setMessages([buildWelcomeMessage(lang)]);
  };

  const getChipIcon = (target: string) => {
    switch (target) {
      case 'sertifikasi':
        return <Award className="w-3 h-3 shrink-0" strokeWidth={1.75} />;
      case 'proyek':
        return <Layers className="w-3 h-3 shrink-0" strokeWidth={1.75} />;
      case 'finops-calculator':
        return <Calculator className="w-3 h-3 shrink-0" strokeWidth={1.75} />;
      case 'resume':
        return <FileText className="w-3 h-3 shrink-0" strokeWidth={1.75} />;
      default:
        return <Mail className="w-3 h-3 shrink-0" strokeWidth={1.75} />;
    }
  };

  const renderInlineBoldAndLinks = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-slate-900 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }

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
            <ExternalLink className="w-3 h-3 inline" strokeWidth={1.75} />
          </a>
        );
      }

      return part;
    });
  };

  const renderFormattedText = (content: string) => {
    const lines = content.split('\n');
    return (
      <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
        {lines.map((line, idx) => {
          if (!line.trim()) {
            return <div key={idx} className="h-1" />;
          }

          if (line.startsWith('- ') || line.startsWith('* ')) {
            return (
              <div key={idx} className="flex items-start gap-1.5 pl-1">
                <span className="text-cyan-500 font-bold shrink-0 mt-0.5">•</span>
                <span>{renderInlineBoldAndLinks(line.substring(2))}</span>
              </div>
            );
          }

          if (/^\d+\.\s/.test(line)) {
            const match = line.match(/^(\d+\.)\s(.*)/);
            if (match) {
              return (
                <div key={idx} className="flex items-start gap-1.5 pl-1">
                  <span className="text-cyan-500 font-mono font-medium shrink-0">{match[1]}</span>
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

  return (
    <>
      {/* Trigger Button (Bottom Right, Flat Architectural Style, No Glow/Ping/Gradient Slop) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="chatbot-trigger"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 8 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40"
          >
            <button
              id="chatbot-trigger-btn"
              onClick={() => {
                setIsOpen(true);
                setIsMinimized(false);
              }}
              aria-label="Open AI Portfolio Assistant"
              title={lang === 'id' ? 'Tanya Asisten AI Portofolio' : 'Ask Portfolio Assistant'}
              className={`pressable flex items-center gap-2.5 h-12 px-4 rounded-xl border shadow-lg cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#0e121a] border-white/[0.14] text-slate-100 hover:border-cyan-500/50'
                  : 'bg-slate-900 border-slate-800 text-white hover:bg-slate-800'
              }`}
            >
              <Bot className="w-5 h-5 text-cyan-400 shrink-0" strokeWidth={1.75} />
              <span className="text-xs font-semibold tracking-tight">
                {lang === 'id' ? 'Tanya AI' : 'Ask AI'}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Origin-Aware Chat Dialog Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chatbot-window"
            id="portfolio-chatbot-modal"
            style={{ transformOrigin: 'bottom right' }}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className={`fixed z-50 flex flex-col border shadow-2xl ${
              isMinimized
                ? 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-80 sm:w-96 rounded-xl'
                : 'inset-x-3 bottom-3 sm:inset-auto sm:bottom-6 sm:right-6 sm:w-[420px] md:w-[440px] h-[min(580px,84dvh)] rounded-2xl'
            } ${
              theme === 'dark'
                ? 'bg-[#0b0e14] border-white/[0.12] text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {/* Window Header */}
            <div
              className={`px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0 ${
                isMinimized ? 'rounded-xl' : 'rounded-t-2xl'
              } ${
                theme === 'dark' ? 'bg-[#111622] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${
                    theme === 'dark'
                      ? 'bg-[#090b10] border-white/[0.1] text-cyan-400'
                      : 'bg-slate-900 border-slate-900 text-white'
                  }`}
                >
                  <Bot className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                      Heri AI Assistant
                    </h3>
                    <span className="font-mono text-[11px] text-cyan-500 shrink-0">Gemini</span>
                  </div>
                  <p className={`text-xs truncate ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                    {lang === 'id' ? 'Asisten portofolio' : 'Portfolio guide'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={handleResetChat}
                  title={lang === 'id' ? 'Reset percakapan' : 'Reset chat'}
                  aria-label="Reset conversation"
                  className="pressable h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-200 hover:bg-white/[0.06] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  title={isMinimized ? 'Expand' : 'Minimize'}
                  aria-label={isMinimized ? 'Expand assistant' : 'Minimize assistant'}
                  className="pressable h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-200 hover:bg-white/[0.06] cursor-pointer"
                >
                  {isMinimized ? <Maximize2 className="w-4 h-4" strokeWidth={1.75} /> : <Minimize2 className="w-4 h-4" strokeWidth={1.75} />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title={lang === 'id' ? 'Tutup' : 'Close'}
                  aria-label="Close assistant"
                  className="pressable h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Message History List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm" id="chatbot-messages-container">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[88%] p-3.5 rounded-xl relative group border ${
                          msg.role === 'user'
                            ? theme === 'dark'
                              ? 'bg-cyan-500/15 border-cyan-500/30 text-slate-100 rounded-br-xs'
                              : 'bg-slate-900 border-slate-900 text-white rounded-br-xs'
                            : theme === 'dark'
                            ? 'bg-[#111622] border-white/[0.08] text-slate-200 rounded-bl-xs'
                            : 'bg-slate-100 border-slate-200 text-slate-900 rounded-bl-xs'
                        }`}
                      >
                        {renderFormattedText(msg.content)}

                        {msg.actionChips && msg.actionChips.length > 0 && (
                          <div
                            className={`mt-3 pt-2.5 border-t flex flex-wrap gap-1.5 ${
                              theme === 'dark' ? 'border-white/[0.08]' : 'border-slate-200'
                            }`}
                          >
                            {msg.actionChips.map((chip, cIdx) => (
                              <button
                                key={cIdx}
                                onClick={() => handleActionChipClick(chip)}
                                className={`pressable inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                                  theme === 'dark'
                                    ? 'bg-[#090b10] border-white/[0.1] text-cyan-400 hover:border-cyan-500/50'
                                    : 'bg-white border-slate-300 text-cyan-700 hover:bg-slate-50'
                                }`}
                              >
                                {getChipIcon(chip.target)}
                                <span>{chip.label}</span>
                              </button>
                            ))}
                          </div>
                        )}

                        <div
                          className={`flex items-center justify-between gap-2 mt-2 pt-1 text-[11px] font-mono tabular-nums ${
                            msg.role === 'user' && theme === 'light' ? 'text-white/70' : 'text-slate-400'
                          }`}
                        >
                          <span>{msg.timestamp}</span>
                          <button
                            onClick={() => handleCopyMessage(msg.id, msg.content)}
                            className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150 p-1 hover:text-cyan-400 cursor-pointer"
                            aria-label={lang === 'id' ? 'Salin pesan' : 'Copy message'}
                            title={lang === 'id' ? 'Salin pesan' : 'Copy message'}
                          >
                            {hasCopiedId === msg.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.75} />
                            ) : (
                              <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {isLoading && (
                    <div className="flex items-start">
                      <div
                        className={`px-3.5 py-2.5 rounded-xl border flex items-center gap-2 text-xs ${
                          theme === 'dark'
                            ? 'bg-[#111622] border-white/[0.08] text-slate-400'
                            : 'bg-slate-100 border-slate-200 text-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-1">
                          {[0, 0.15, 0.3].map((delay, i) => (
                            <motion.span
                              key={i}
                              className="w-1.5 h-1.5 rounded-full bg-cyan-500"
                              animate={shouldReduceMotion ? { opacity: 0.7 } : { opacity: [0.3, 1, 0.3] }}
                              transition={{ duration: 0.9, repeat: Infinity, delay, ease: 'easeInOut' }}
                            />
                          ))}
                        </div>
                        <span>{lang === 'id' ? 'Memproses...' : 'Thinking...'}</span>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Suggested Questions */}
                {messages.length <= 2 && (
                  <div
                    className={`px-4 py-2.5 border-t shrink-0 ${
                      theme === 'dark' ? 'border-white/[0.08] bg-[#0e121a]' : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto scrollbar-none">
                      {suggestedPrompts.map((p) => {
                        const Icon = p.icon;
                        return (
                          <button
                            key={p.id}
                            onClick={() => handleSendMessage(p.text)}
                            className={`pressable text-left text-xs px-2.5 py-1.5 rounded-lg border flex items-center gap-1.5 cursor-pointer ${
                              theme === 'dark'
                                ? 'bg-[#090b10] border-white/[0.08] text-slate-300 hover:border-cyan-500/40'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-600/40'
                            }`}
                          >
                            <Icon className="w-3 h-3 text-cyan-500 shrink-0" strokeWidth={1.75} />
                            <span className="truncate max-w-[200px] sm:max-w-[260px]">{p.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Input Bar */}
                <div
                  className={`p-3 border-t rounded-b-2xl shrink-0 ${
                    theme === 'dark' ? 'bg-[#111622] border-white/[0.08]' : 'bg-white border-slate-200'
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
                      aria-label={lang === 'id' ? 'Tulis pertanyaan' : 'Ask a question'}
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder={
                        lang === 'id' ? 'Tanya proyek, sertifikasi, atau FinOps' : 'Ask about projects, certs, or FinOps'
                      }
                      className={`flex-1 h-10 px-3.5 text-xs sm:text-sm rounded-lg border outline-hidden transition-colors duration-150 ${
                        theme === 'dark'
                          ? 'bg-[#090b10] border-white/[0.1] text-slate-200 placeholder-slate-500 focus:border-cyan-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-600'
                      }`}
                    />

                    <button
                      type="submit"
                      disabled={!inputMessage.trim() || isLoading}
                      className={`pressable h-10 w-10 flex items-center justify-center rounded-lg shrink-0 ${
                        inputMessage.trim() && !isLoading
                          ? theme === 'dark'
                            ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300 cursor-pointer'
                            : 'bg-slate-900 text-white hover:bg-slate-800 cursor-pointer'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                      }`}
                      aria-label={lang === 'id' ? 'Kirim pesan' : 'Send message'}
                    >
                      <Send className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </form>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
