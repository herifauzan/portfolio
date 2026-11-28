import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  certificationsData,
  publicationsData,
  educationData,
  honorsData
} from '../data/portfolioData';
import { Language, ThemeMode } from '../types';
import {
  BookOpen,
  GraduationCap,
  Trophy,
  ShieldCheck,
  CheckCircle,
  Clock,
  Calendar,
  Search,
  ChevronDown,
  Layers,
  Info,
  X
} from 'lucide-react';

interface CertificationsPublicationsProps {
  lang: Language;
  theme: ThemeMode;
}

export const CertificationsPublications: React.FC<CertificationsPublicationsProps> = ({
  lang,
  theme
}) => {
  const [selectedIssuer, setSelectedIssuer] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedCertId, setExpandedCertId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const issuerTabs = [
    { id: 'all', label: lang === 'id' ? 'Semua penyelenggara' : 'All issuers', count: certificationsData.length },
    { id: 'microsoft', label: 'Microsoft', count: certificationsData.filter((c) => c.category === 'microsoft').length },
    { id: 'google', label: 'Google Cloud', count: certificationsData.filter((c) => c.category === 'google').length },
    { id: 'aws', label: 'AWS', count: certificationsData.filter((c) => c.category === 'aws').length },
    { id: 'cncf', label: 'CNCF / Linux', count: certificationsData.filter((c) => c.category === 'cncf').length },
    { id: 'alibaba', label: 'Alibaba Cloud', count: certificationsData.filter((c) => c.category === 'alibaba').length },
    { id: 'accenture', label: 'Accenture', count: certificationsData.filter((c) => c.category === 'accenture').length }
  ];

  const filteredCertifications = useMemo(() => {
    return certificationsData.filter((cert) => {
      if (selectedIssuer !== 'all' && cert.category !== selectedIssuer) {
        return false;
      }
      if (selectedLevel !== 'all') {
        if (selectedLevel === 'Expert-Professional') {
          if (cert.level !== 'Expert' && cert.level !== 'Professional') return false;
        } else if (cert.level !== selectedLevel) {
          return false;
        }
      }
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        return (
          cert.name.toLowerCase().includes(query) ||
          cert.officialTitle.toLowerCase().includes(query) ||
          cert.code.toLowerCase().includes(query) ||
          cert.learningTopics.some((t) => t.toLowerCase().includes(query)) ||
          cert.issuer.toLowerCase().includes(query) ||
          Boolean(cert.evidenceNumber?.toLowerCase().includes(query))
        );
      }
      return true;
    });
  }, [selectedIssuer, selectedLevel, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedCertId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="sertifikasi"
      className={`section-py transition-colors duration-200 ${
        theme === 'dark' ? 'bg-[#090b10] text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-fluid-section font-semibold">
            {lang === 'id' ? 'Sertifikasi, Publikasi & Pendidikan' : 'Certifications, Publications & Education'}
          </h2>
          <p className={`mt-2 text-sm sm:text-base max-w-2xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            {lang === 'id'
              ? 'Daftar 13 sertifikasi resmi Microsoft, Google Cloud, AWS, CNCF, Alibaba Cloud, dan Accenture beserta kurikulumnya.'
              : 'All 13 official certifications from Microsoft, Google Cloud, AWS, CNCF, Alibaba Cloud, and Accenture with syllabi.'}
          </p>
        </div>

        {/* 1. Certifications */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-cyan-500 shrink-0" strokeWidth={1.75} />
              <h3 className="text-lg sm:text-xl font-semibold">
                {lang === 'id' ? 'Sertifikat kompetensi' : 'Official certifications'}
              </h3>
              <span className="font-mono text-xs tabular-nums text-slate-400">
                ({filteredCertifications.length})
              </span>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" strokeWidth={1.75} />
              <input
                type="text"
                id="search-cert-input"
                aria-label={lang === 'id' ? 'Cari sertifikasi' : 'Search certifications'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'id' ? 'Cari kode atau topik' : 'Search code or topic'}
                className={`w-full h-10 pl-10 pr-9 text-xs sm:text-sm rounded-lg border focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-colors duration-150 ${
                  theme === 'dark'
                    ? 'bg-[#0e121a] border-white/[0.1] text-slate-200 placeholder-slate-500'
                    : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear certificate search"
                  className="pressable absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
              )}
            </div>
          </div>

          {/* Filter Tabs: Issuer (Scrollable strip on mobile) */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-2 mb-3 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
            id="cert-issuer-filters"
          >
            {issuerTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedIssuer(tab.id)}
                className={`pressable h-10 px-3.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer flex items-center gap-1.5 border ${
                  selectedIssuer === tab.id
                    ? theme === 'dark'
                      ? 'bg-cyan-400 text-slate-950 border-cyan-400 font-semibold'
                      : 'bg-slate-900 text-white border-slate-900 font-semibold'
                    : theme === 'dark'
                    ? 'bg-[#0e121a] text-slate-300 border-white/[0.08] hover:text-white'
                    : 'bg-white text-slate-700 border-slate-200 hover:text-slate-900'
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-mono text-[11px] opacity-75 tabular-nums">{tab.count}</span>
              </button>
            ))}
          </div>

          {/* Filter Sub-Tabs: Level */}
          <div className="flex flex-wrap items-center gap-2 mb-7 text-xs">
            <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>
              {lang === 'id' ? 'Level:' : 'Level:'}
            </span>
            {[
              { id: 'all', label: lang === 'id' ? 'Semua' : 'All' },
              { id: 'Expert-Professional', label: 'Expert & Professional (4)' },
              { id: 'Associate', label: 'Associate (4)' },
              { id: 'Fundamentals', label: 'Fundamentals (5)' }
            ].map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setSelectedLevel(lvl.id)}
                className={`pressable h-8 px-2.5 rounded-md text-xs font-medium border cursor-pointer ${
                  selectedLevel === lvl.id
                    ? theme === 'dark'
                      ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-300'
                      : 'bg-cyan-50 border-cyan-500/50 text-cyan-800'
                    : theme === 'dark'
                    ? 'bg-[#0e121a] border-white/[0.08] text-slate-400 hover:text-slate-200'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          {/* 13 Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" id="certifications-grid">
            {filteredCertifications.map((cert) => {
              const isExpanded = expandedCertId === cert.id;
              const isSeniorTier = cert.level === 'Expert' || cert.level === 'Professional';
              return (
                <article
                  key={cert.id}
                  id={`cert-card-${cert.id}`}
                  className={`hover-card-surface p-5 rounded-xl border flex flex-col justify-between ${
                    theme === 'dark'
                      ? 'bg-[#0e121a] border-white/[0.08] hover:border-white/[0.16]'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs text-slate-400">{cert.issuer}</span>
                      <span
                        className={`font-mono text-[11px] font-medium px-2 py-0.5 rounded border ${
                          isSeniorTier
                            ? 'bg-cyan-500/10 text-cyan-500 border-cyan-500/30'
                            : theme === 'dark'
                            ? 'bg-[#090b10] text-slate-300 border-white/[0.08]'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {cert.level}
                      </span>
                    </div>

                    <h4 className="text-base font-semibold tracking-tight mb-1.5 text-slate-900 dark:text-slate-100 leading-snug">
                      {cert.name}
                    </h4>

                    <div className="space-y-1 mb-3">
                      <p className={`text-xs font-mono font-medium ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'}`}>
                        {cert.code}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                        {cert.officialTitle}
                      </p>
                    </div>

                    <div
                      className={`grid grid-cols-2 gap-2 text-xs font-mono tabular-nums mb-4 p-2.5 rounded-lg border ${
                        theme === 'dark'
                          ? 'bg-[#090b10] border-white/[0.06] text-slate-400'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.75} />
                        <span className="truncate">{cert.durationHours.replace('Lama pendidikan ', '')}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={1.75} />
                        <span className="truncate">{cert.period}</span>
                      </div>
                    </div>

                    {/* Expandable Curriculum */}
                    <div className="mb-3">
                      <button
                        type="button"
                        onClick={() => toggleExpand(cert.id)}
                        aria-expanded={isExpanded}
                        className={`pressable w-full flex items-center justify-between min-h-[36px] text-xs font-medium py-1.5 px-2.5 rounded-lg border cursor-pointer ${
                          theme === 'dark'
                            ? 'border-white/[0.06] bg-[#090b10] hover:bg-slate-900 text-slate-300'
                            : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-cyan-500" strokeWidth={1.75} />
                          <span>
                            {lang === 'id'
                              ? `Silabus (${cert.learningTopics.length})`
                              : `Curriculum (${cert.learningTopics.length})`}
                          </span>
                        </span>
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                        >
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.75} />
                        </motion.div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.ul
                            initial={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            animate={shouldReduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                            className="overflow-hidden mt-2 space-y-1.5 pl-2.5 border-l border-cyan-500/40 text-xs text-slate-600 dark:text-slate-300"
                          >
                            {cert.learningTopics.map((topic, tIdx) => (
                              <li key={tIdx} className="leading-relaxed flex items-start gap-1.5">
                                <span className="text-cyan-500 shrink-0">•</span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div
                    className={`pt-3 border-t flex items-center justify-between text-xs ${
                      theme === 'dark' ? 'border-white/[0.06]' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-medium text-emerald-500">
                      <CheckCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>
                        {cert.evidence === 'ADA'
                          ? lang === 'id'
                            ? 'Terverifikasi'
                            : 'Verified'
                          : lang === 'id'
                          ? 'Program internal'
                          : 'Internal program'}
                      </span>
                    </div>

                    <span className="font-mono text-xs tabular-nums text-slate-400">{cert.period}</span>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredCertifications.length === 0 && (
            <div
              className={`text-center py-12 rounded-xl border ${
                theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-white border-slate-200'
              }`}
            >
              <Info className="w-7 h-7 mx-auto text-slate-400 mb-2" strokeWidth={1.75} />
              <p className="text-sm font-medium">
                {lang === 'id' ? 'Tidak ada sertifikasi yang cocok' : 'No matching certifications found'}
              </p>
            </div>
          )}
        </div>

        {/* 2. Publications */}
        <div className="mb-16">
          <div className="flex items-center gap-2.5 mb-6">
            <BookOpen className="w-5 h-5 text-cyan-500" strokeWidth={1.75} />
            <h3 className="text-lg sm:text-xl font-semibold">
              {lang === 'id' ? 'Buku & karya publikasi' : 'Books & publications'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="publications-grid">
            {publicationsData.map((pub) => (
              <div
                key={pub.id}
                id={`pub-card-${pub.id}`}
                className={`p-5 sm:p-6 rounded-xl border ${
                  theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-white border-slate-200'
                }`}
              >
                <span className="font-mono text-xs font-medium text-emerald-500 block mb-2">
                  {lang === 'id' ? pub.type : pub.typeEn}
                </span>

                <h4 className="text-base sm:text-lg font-semibold tracking-tight mb-2.5 text-slate-900 dark:text-slate-100">
                  {pub.title}
                </h4>

                <p className={`text-xs sm:text-sm leading-relaxed mb-4 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                  {pub.description[lang]}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {pub.topics.map((topic, idx) => (
                    <span
                      key={idx}
                      className={`px-2 py-0.5 rounded text-xs font-mono border ${
                        theme === 'dark'
                          ? 'bg-[#090b10] border-white/[0.08] text-slate-400'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Education & Honors */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-5">
              <GraduationCap className="w-5 h-5 text-cyan-500" strokeWidth={1.75} />
              <h3 className="text-lg sm:text-xl font-semibold">
                {lang === 'id' ? 'Pendidikan formal' : 'Formal education'}
              </h3>
            </div>

            <div className="space-y-4" id="education-list">
              {educationData.map((edu) => (
                <div
                  key={edu.id}
                  className={`p-5 rounded-xl border ${
                    theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                      {edu.institution}
                    </span>
                    <span className="text-xs font-mono tabular-nums text-cyan-500">
                      {edu.period}
                    </span>
                  </div>

                  <div className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    {edu.degree} — {edu.field}
                  </div>

                  {edu.notes && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">{edu.notes}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-5">
              <Trophy className="w-5 h-5 text-cyan-500" strokeWidth={1.75} />
              <h3 className="text-lg sm:text-xl font-semibold">
                {lang === 'id' ? 'Penghargaan' : 'Honors & awards'}
              </h3>
            </div>

            <div className="space-y-4" id="honors-list">
              {honorsData.map((award) => (
                <div
                  key={award.id}
                  className={`p-5 rounded-xl border ${
                    theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-white border-slate-200'
                  }`}
                >
                  <span className="font-mono text-xs text-cyan-500 block mb-1">
                    {award.rank}
                  </span>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1">
                    {award.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{award.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
