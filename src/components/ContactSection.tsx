import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Language, ThemeMode } from '../types';
import {
  Mail,
  Linkedin,
  MapPin,
  Send,
  Check,
  Copy,
  ExternalLink,
  MessageSquare,
  Sparkles
} from 'lucide-react';

interface ContactSectionProps {
  lang: Language;
  theme: ThemeMode;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  theme
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'cloud-architecture',
    message: ''
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Construct mailto link
    const subject = encodeURIComponent(`[Konsultasi IT] ${formData.topic.toUpperCase()} - ${formData.name}`);
    const body = encodeURIComponent(
      `Halo Ir. Heri Fauzan,\n\nNama: ${formData.name}\nEmail: ${formData.email}\nTopik: ${formData.topic}\n\nPesan:\n${formData.message}`
    );
    
    setIsSubmitted(true);
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section
      id="kontak"
      className={`py-20 md:py-28 transition-colors ${
        theme === 'dark' ? 'bg-slate-900/60 text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-cyan-500 bg-cyan-500/10 border border-cyan-500/20 mb-3">
            <Send className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'Mari Berdiskusi' : 'Get In Touch'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {lang === 'id' ? 'Hubungi Konsultan TI' : 'Contact IT Consultant'}
          </h2>
          <p className={`mt-2 text-base ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            {lang === 'id'
              ? 'Tersedia untuk konsultasi arsitektur cloud, asesmen teknologi perbankan & fintech, FinOps cost audit, serta corporate training.'
              : 'Available for enterprise cloud architecture advisory, FinOps cost reviews, Kubernetes migrations, and executive technical training.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Cards: Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            {/* Primary Email Card */}
            <div className={`p-5 rounded-2xl border transition-all ${
              theme === 'dark' ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200 shadow-2xs'
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      {lang === 'id' ? 'Email Utama (Outlook)' : 'Primary Email (Outlook)'}
                    </div>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-cyan-500 transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                    theme === 'dark'
                      ? 'border-slate-800 bg-slate-900 text-slate-300 hover:text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 shadow-2xs'
                  }`}
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              {copiedEmail && (
                <div className="text-xs text-emerald-500 font-medium mt-2 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>{lang === 'id' ? 'Alamat email berhasil disalin!' : 'Email address copied!'}</span>
                </div>
              )}
            </div>

            {/* Secondary Email Card (Gmail) */}
            <div className={`p-5 rounded-2xl border transition-all ${
              theme === 'dark' ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200 shadow-2xs'
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      {lang === 'id' ? 'Email Alternatif (Gmail)' : 'Alternative Email (Gmail)'}
                    </div>
                    <a
                      href={`mailto:${personalInfo.secondaryEmail}`}
                      className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-blue-500 transition-colors"
                    >
                      {personalInfo.secondaryEmail}
                    </a>
                  </div>
                </div>

                <a
                  href={`mailto:${personalInfo.secondaryEmail}`}
                  className={`p-2 rounded-lg border flex items-center gap-1 text-xs font-semibold ${
                    theme === 'dark'
                      ? 'border-slate-800 bg-slate-900 text-blue-400 hover:text-blue-300'
                      : 'border-slate-300 bg-white text-blue-700 hover:bg-slate-100 shadow-2xs'
                  }`}
                  title="Send to Gmail"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'id' ? 'Kirim' : 'Send'}</span>
                </a>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className={`p-5 rounded-2xl border transition-all ${
              theme === 'dark' ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200 shadow-2xs'
            }`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      LinkedIn Profile
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      in/{personalInfo.linkedinHandle}
                    </div>
                  </div>
                </div>

                <a
                  id="linkedin-direct-link"
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2 rounded-lg border flex items-center gap-1 text-xs font-semibold ${
                    theme === 'dark'
                      ? 'border-slate-800 bg-slate-900 text-blue-400 hover:text-blue-300'
                      : 'border-slate-300 bg-white text-blue-700 hover:bg-slate-100 shadow-2xs'
                  }`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Kunjungi</span>
                </a>
              </div>
            </div>

            {/* Location Badge */}
            <div className={`p-4 rounded-xl border flex items-center gap-3 text-xs ${
              theme === 'dark' ? 'bg-slate-950/40 border-slate-800/60 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
            }`}>
              <MapPin className="w-4 h-4 text-cyan-500 shrink-0" />
              <span>{lang === 'id' ? 'Berdomisili di Area DKI Jakarta, Indonesia (Tersedia Hybrid & Remote)' : 'Based in DKI Jakarta, Indonesia (Available for Hybrid & Remote Consulting)'}</span>
            </div>
          </div>

          {/* Right Column: Direct Consultation Form */}
          <div className={`lg:col-span-7 p-6 sm:p-8 rounded-2xl border ${
            theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200 shadow-sm'
          }`}>
            <h3 className="text-lg font-bold tracking-tight mb-2 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-500" />
              <span>{lang === 'id' ? 'Formulir Diskusi & Konsultasi' : 'Consultation Inquiry Form'}</span>
            </h3>
            <p className={`text-xs sm:text-sm mb-6 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
              {lang === 'id'
                ? 'Kirimkan rincian kebutuhan arsitektur cloud atau agenda training organisasi Anda.'
                : 'Send your project scope, architecture assessment query, or corporate training agenda.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" id="consultation-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    {lang === 'id' ? 'Nama Lengkap *' : 'Full Name *'}
                  </label>
                  <input
                    id="contact-form-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-800 text-slate-200 placeholder:text-slate-600'
                        : 'bg-white border-slate-200 text-slate-800 placeholder:text-slate-400 shadow-2xs'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    {lang === 'id' ? 'Alamat Email *' : 'Email Address *'}
                  </label>
                  <input
                    id="contact-form-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-800 text-slate-200 placeholder:text-slate-600'
                        : 'bg-white border-slate-200 text-slate-800 placeholder:text-slate-400 shadow-2xs'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  {lang === 'id' ? 'Topik Konsultasi' : 'Consulting Topic'}
                </label>
                <select
                  id="contact-form-topic"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-slate-800 text-slate-200'
                      : 'bg-white border-slate-200 text-slate-800 shadow-2xs'
                  }`}
                >
                  <option value="cloud-architecture">Cloud Architecture & Multi-Cloud Assessment (Azure/AWS)</option>
                  <option value="kubernetes-devops">Kubernetes Orchestration & CI/CD Pipeline Modernization</option>
                  <option value="finops-cost-audit">FinOps & Cloud Cost Optimization (15-25% Reduction)</option>
                  <option value="banking-tech-review">Banking & Financial Services Architecture Review</option>
                  <option value="corporate-training">Corporate DevOps / Kubernetes Technical Training</option>
                  <option value="other-consulting">General IT Consulting / Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  {lang === 'id' ? 'Pesan / Keterangan Proyek *' : 'Message / Project Scope *'}
                </label>
                <textarea
                  id="contact-form-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={lang === 'id' ? 'Ceritakan tantangan teknologi atau kebutuhan proyek Anda...' : 'Tell me about your infrastructure challenges or project scope...'}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-slate-800 text-slate-200 placeholder:text-slate-600'
                      : 'bg-white border-slate-200 text-slate-800 placeholder:text-slate-400 shadow-2xs'
                  }`}
                />
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors shadow-md shadow-cyan-500/20 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{lang === 'id' ? 'Kirim Pesan Konsultasi' : 'Send Consultation Inquiry'}</span>
              </button>

              {isSubmitted && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'id'
                      ? 'Klien email Anda telah dibuka dengan draf pesan siap dikirim.'
                      : 'Your email client has opened with the message draft ready to send.'}
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
