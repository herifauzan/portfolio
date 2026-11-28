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
  ExternalLink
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
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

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
      className={`section-py transition-colors duration-200 ${
        theme === 'dark' ? 'bg-[#0c0f16] text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-12">
          <h2 className="text-fluid-section font-semibold">
            {lang === 'id' ? 'Hubungi Konsultan TI' : 'Contact IT Consultant'}
          </h2>
          <p className={`mt-2 text-sm sm:text-base max-w-2xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            {lang === 'id'
              ? 'Konsultasi arsitektur cloud, asesmen teknologi perbankan, audit biaya FinOps, dan pelatihan korporat.'
              : 'Available for cloud architecture advisory, FinOps reviews, Kubernetes migrations, and corporate training.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div
              className={`p-5 rounded-xl border ${
                theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-slate-400 shrink-0" strokeWidth={1.75} />
                  <div className="min-w-0">
                    <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      {lang === 'id' ? 'Email utama (Outlook)' : 'Primary email (Outlook)'}
                    </div>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 hover:text-cyan-500 transition-colors truncate block"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  id="copy-email-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  className={`pressable h-10 w-10 flex items-center justify-center rounded-lg border shrink-0 cursor-pointer ${
                    theme === 'dark'
                      ? 'border-white/[0.1] bg-[#090b10] text-slate-300 hover:text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-500" strokeWidth={1.75} />
                  ) : (
                    <Copy className="w-4 h-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>
              {copiedEmail && (
                <div className="text-xs text-emerald-500 font-medium mt-2">
                  {lang === 'id' ? 'Alamat email disalin' : 'Email copied'}
                </div>
              )}
            </div>

            <div
              className={`p-5 rounded-xl border ${
                theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-slate-400 shrink-0" strokeWidth={1.75} />
                  <div className="min-w-0">
                    <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      {lang === 'id' ? 'Email alternatif (Gmail)' : 'Alternative email (Gmail)'}
                    </div>
                    <a
                      href={`mailto:${personalInfo.secondaryEmail}`}
                      className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 hover:text-cyan-500 transition-colors truncate block"
                    >
                      {personalInfo.secondaryEmail}
                    </a>
                  </div>
                </div>

                <a
                  href={`mailto:${personalInfo.secondaryEmail}`}
                  className={`pressable h-10 px-3 rounded-lg border flex items-center gap-1.5 text-xs font-medium shrink-0 ${
                    theme === 'dark'
                      ? 'border-white/[0.1] bg-[#090b10] text-slate-200 hover:text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>{lang === 'id' ? 'Kirim' : 'Email'}</span>
                </a>
              </div>
            </div>

            <div
              className={`p-5 rounded-xl border ${
                theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin className="w-5 h-5 text-slate-400 shrink-0" strokeWidth={1.75} />
                  <div className="min-w-0">
                    <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                      LinkedIn
                    </div>
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      in/{personalInfo.linkedinHandle}
                    </div>
                  </div>
                </div>

                <a
                  id="linkedin-direct-link"
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`pressable h-10 px-3 rounded-lg border flex items-center gap-1.5 text-xs font-medium shrink-0 ${
                    theme === 'dark'
                      ? 'border-white/[0.1] bg-[#090b10] text-slate-200 hover:text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{lang === 'id' ? 'Profil' : 'Profile'}</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>

            <div
              className={`p-4 rounded-xl border flex items-center gap-3 text-xs ${
                theme === 'dark' ? 'bg-[#090b10] border-white/[0.06] text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <MapPin className="w-4 h-4 text-cyan-500 shrink-0" strokeWidth={1.75} />
              <span>
                {lang === 'id'
                  ? 'DKI Jakarta, Indonesia • Tersedia untuk konsultasi hybrid dan remote'
                  : 'DKI Jakarta, Indonesia • Available for hybrid and remote engagements'}
              </span>
            </div>
          </div>

          {/* Direct Consultation Form */}
          <div
            className={`lg:col-span-7 p-5 sm:p-7 rounded-xl border ${
              theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <h3 className="text-base sm:text-lg font-semibold mb-1.5">
              {lang === 'id' ? 'Formulir konsultasi' : 'Consultation inquiry'}
            </h3>
            <p className={`text-xs sm:text-sm mb-6 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
              {lang === 'id'
                ? 'Sertakan ringkasan kebutuhan infrastruktur atau jadwal pelatihan organisasi.'
                : 'Share your infrastructure scope or corporate training schedule.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" id="consultation-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-form-name" className="block text-xs font-medium mb-1.5">
                    {lang === 'id' ? 'Nama lengkap' : 'Full name'}
                  </label>
                  <input
                    id="contact-form-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full h-11 px-3.5 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                      theme === 'dark'
                        ? 'bg-[#090b10] border-white/[0.1] text-slate-200'
                        : 'bg-white border-slate-200 text-slate-800'
                    }`}
                  />
                </div>

                <div>
                  <label htmlFor="contact-form-email" className="block text-xs font-medium mb-1.5">
                    {lang === 'id' ? 'Alamat email' : 'Email address'}
                  </label>
                  <input
                    id="contact-form-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className={`w-full h-11 px-3.5 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                      theme === 'dark'
                        ? 'bg-[#090b10] border-white/[0.1] text-slate-200 placeholder:text-slate-600'
                        : 'bg-white border-slate-200 text-slate-800 placeholder:text-slate-400'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-form-topic" className="block text-xs font-medium mb-1.5">
                  {lang === 'id' ? 'Topik konsultasi' : 'Consulting topic'}
                </label>
                <select
                  id="contact-form-topic"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className={`w-full h-11 px-3.5 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-[#090b10] border-white/[0.1] text-slate-200'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  <option value="cloud-architecture">Cloud Architecture &amp; Multi-Cloud Assessment (Azure/AWS)</option>
                  <option value="kubernetes-devops">Kubernetes Orchestration &amp; CI/CD Modernization</option>
                  <option value="finops-cost-audit">FinOps &amp; Cloud Cost Optimization (15-25%)</option>
                  <option value="banking-tech-review">Banking &amp; Financial Services Architecture Review</option>
                  <option value="corporate-training">Corporate DevOps / Kubernetes Training</option>
                  <option value="other-consulting">General IT Consulting</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-form-message" className="block text-xs font-medium mb-1.5">
                  {lang === 'id' ? 'Keterangan proyek' : 'Project scope'}
                </label>
                <textarea
                  id="contact-form-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none ${
                    theme === 'dark'
                      ? 'bg-[#090b10] border-white/[0.1] text-slate-200'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                className={`pressable w-full flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg text-sm font-semibold cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                <Send className="w-4 h-4" strokeWidth={1.75} />
                <span>{lang === 'id' ? 'Kirim draf email konsultasi' : 'Open email draft'}</span>
              </button>

              {isSubmitted && (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>
                    {lang === 'id'
                      ? 'Aplikasi email dibuka dengan draf pesan.'
                      : 'Your email client opened with the message draft.'}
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
