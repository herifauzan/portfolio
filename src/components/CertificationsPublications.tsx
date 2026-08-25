import React, { useState, useMemo } from 'react';
import {
  certificationsData,
  publicationsData,
  educationData,
  honorsData
} from '../data/portfolioData';
import { Language, ThemeMode, Certification } from '../types';
import {
  Award,
  BookOpen,
  GraduationCap,
  Trophy,
  ShieldCheck,
  CheckCircle,
  Clock,
  Calendar,
  Search,
  ChevronDown,
  ChevronUp,
  FileText,
  BadgeCheck,
  Sparkles,
  Layers,
  Info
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

  // Issuer categories
  const issuerTabs = [
    { id: 'all', label: lang === 'id' ? 'Semua Penyelenggara' : 'All Issuers', count: certificationsData.length },
    { id: 'microsoft', label: 'Microsoft', count: certificationsData.filter(c => c.category === 'microsoft').length },
    { id: 'google', label: 'Google Cloud', count: certificationsData.filter(c => c.category === 'google').length },
    { id: 'aws', label: 'AWS', count: certificationsData.filter(c => c.category === 'aws').length },
    { id: 'cncf', label: 'CNCF / Linux Foundation', count: certificationsData.filter(c => c.category === 'cncf').length },
    { id: 'alibaba', label: 'Alibaba Cloud', count: certificationsData.filter(c => c.category === 'alibaba').length },
    { id: 'accenture', label: 'Accenture', count: certificationsData.filter(c => c.category === 'accenture').length }
  ];

  // Filtered certifications
  const filteredCertifications = useMemo(() => {
    return certificationsData.filter(cert => {
      // Issuer filter
      if (selectedIssuer !== 'all' && cert.category !== selectedIssuer) {
        return false;
      }
      // Level filter
      if (selectedLevel !== 'all') {
        if (selectedLevel === 'Expert-Professional') {
          if (cert.level !== 'Expert' && cert.level !== 'Professional') return false;
        } else if (cert.level !== selectedLevel) {
          return false;
        }
      }
      // Search query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchName = cert.name.toLowerCase().includes(query);
        const matchOfficial = cert.officialTitle.toLowerCase().includes(query);
        const matchCode = cert.code.toLowerCase().includes(query);
        const matchTopics = cert.learningTopics.some(t => t.toLowerCase().includes(query));
        const matchIssuer = cert.issuer.toLowerCase().includes(query);
        const matchEvidence = cert.evidenceNumber?.toLowerCase().includes(query);
        return matchName || matchOfficial || matchCode || matchTopics || matchIssuer || matchEvidence;
      }
      return true;
    });
  }, [selectedIssuer, selectedLevel, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedCertId(prev => (prev === id ? null : id));
  };

  const getIssuerBadgeStyle = (category: string) => {
    switch (category) {
      case 'microsoft':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'google':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'aws':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'cncf':
        return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30';
      case 'alibaba':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/30';
      case 'accenture':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  const getLevelBadgeStyle = (level: string) => {
    switch (level) {
      case 'Expert':
        return 'bg-gradient-to-r from-blue-600/20 to-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold';
      case 'Professional':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 font-bold';
      case 'Associate':
        return 'bg-blue-500/15 text-blue-300 border-blue-500/40 font-semibold';
      case 'Fundamentals':
        return 'bg-slate-500/15 text-slate-300 border-slate-600/40';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <section
      id="sertifikasi"
      className={`py-20 md:py-28 transition-colors ${
        theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50/70 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold text-cyan-500 bg-cyan-500/10 border border-cyan-500/20 mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'Kredensial Resmi & Karya Ilmiah' : 'Official Credentials & Publications'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {lang === 'id' ? 'Sertifikasi Kompetensi, Buku & Pendidikan' : 'Certifications, Books & Education'}
          </h2>
          <p className={`mt-3 text-base ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            {lang === 'id'
              ? 'Daftar lengkap 13 sertifikasi resmi Microsoft, Google Cloud, AWS, CNCF, Alibaba Cloud & Accenture, dilengkapi silabus kurikulum dan verifikasi kompetensi.'
              : 'Complete portfolio of 13 official certifications from Microsoft, Google Cloud, AWS, CNCF, Alibaba Cloud & Accenture with curriculum breakdown and verification details.'}
          </p>
        </div>

        {/* 1. Certifications Showcase Header & Controls */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-500" />
              <h3 className="text-xl font-bold tracking-tight">
                {lang === 'id' ? 'Sertifikat Kompetensi & Keahlian Resmi' : 'Official Competency Certifications'}
              </h3>
              <span className={`text-xs px-2 py-0.5 rounded-full font-mono font-bold ${
                theme === 'dark' ? 'bg-cyan-500/15 text-cyan-400' : 'bg-cyan-100 text-cyan-800'
              }`}>
                {filteredCertifications.length} {lang === 'id' ? 'Sertifikat' : 'Certificates'}
              </span>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                id="search-cert-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'id' ? 'Cari sertifikasi, topik, kode...' : 'Search certs, topics, code...'}
                className={`w-full pl-9 pr-3 py-2 text-xs rounded-xl border transition-all focus:outline-none focus:ring-1 focus:ring-cyan-500 ${
                  theme === 'dark'
                    ? 'bg-slate-900/80 border-slate-800 text-slate-200 placeholder-slate-500'
                    : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 shadow-xs'
                }`}
              />
            </div>
          </div>

          {/* Filter Tabs: Issuer */}
          <div className="flex flex-wrap gap-2 mb-4" id="cert-issuer-filters">
            {issuerTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedIssuer(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedIssuer === tab.id
                    ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                    : theme === 'dark'
                    ? 'bg-slate-900/70 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800/80'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  selectedIssuer === tab.id
                    ? 'bg-slate-950/20 text-slate-950 font-bold'
                    : theme === 'dark'
                    ? 'bg-slate-800 text-slate-400'
                    : 'bg-slate-100 text-slate-600'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* Filter Sub-Tabs: Level */}
          <div className="flex flex-wrap items-center gap-2 mb-6 text-xs text-slate-400">
            <span className="font-semibold">{lang === 'id' ? 'Level Tingkatan:' : 'Level Filter:'}</span>
            {[
              { id: 'all', label: lang === 'id' ? 'Semua Level' : 'All Levels' },
              { id: 'Expert-Professional', label: 'Expert & Professional (4)' },
              { id: 'Associate', label: 'Associate (4)' },
              { id: 'Fundamentals', label: 'Fundamentals (5)' }
            ].map(lvl => (
              <button
                key={lvl.id}
                onClick={() => setSelectedLevel(lvl.id)}
                className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                  selectedLevel === lvl.id
                    ? 'bg-blue-600 text-white font-semibold'
                    : theme === 'dark'
                    ? 'bg-slate-900 text-slate-400 hover:text-slate-200'
                    : 'bg-slate-200/70 text-slate-700 hover:bg-slate-300/70'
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
              return (
                <div
                  key={cert.id}
                  id={`cert-card-${cert.id}`}
                  className={`p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                    theme === 'dark'
                      ? 'bg-slate-900/70 border-slate-800/90 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-950/20'
                      : 'bg-white border-slate-200 hover:border-cyan-500/40 hover:shadow-md'
                  }`}
                >
                  <div>
                    {/* Header Chips */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${getIssuerBadgeStyle(cert.category)}`}>
                        {cert.issuer}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-[11px] border font-mono ${getLevelBadgeStyle(cert.level)}`}>
                        {cert.level}
                      </span>
                    </div>

                    {/* Cert Name */}
                    <h4 className="text-base font-bold tracking-tight mb-2 text-slate-900 dark:text-white leading-snug">
                      {cert.name}
                    </h4>

                    {/* Official Title & Code */}
                    <div className="space-y-1 mb-3">
                      <p className={`text-xs font-mono font-medium ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'}`}>
                        {cert.code}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 italic">
                        {cert.officialTitle}
                      </p>
                    </div>

                    {/* Meta info: Duration & Period */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 dark:text-slate-400 mb-4 p-2.5 rounded-lg bg-slate-100/60 dark:bg-slate-950/50 border border-slate-200/50 dark:border-slate-800/60">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3 h-3 text-cyan-500 shrink-0" />
                        <span className="truncate">{cert.durationHours.replace('Lama pendidikan ', '')}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-cyan-500 shrink-0" />
                        <span className="truncate">{cert.period}</span>
                      </div>
                    </div>

                    {/* Expandable Syllabus / Learning Topics */}
                    <div className="mb-3">
                      <button
                        onClick={() => toggleExpand(cert.id)}
                        className={`w-full flex items-center justify-between text-xs font-semibold py-1.5 px-2 rounded-lg transition-colors cursor-pointer ${
                          theme === 'dark'
                            ? 'hover:bg-slate-800 text-slate-300'
                            : 'hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-cyan-500" />
                          <span>{lang === 'id' ? `Silabus Materi (${cert.learningTopics.length})` : `Curriculum (${cert.learningTopics.length})`}</span>
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                        )}
                      </button>

                      {/* Expanded Topics List */}
                      {isExpanded && (
                        <ul className="mt-2.5 space-y-1.5 pl-2 border-l-2 border-cyan-500/40 text-[11px] text-slate-600 dark:text-slate-300 animate-in fade-in duration-200">
                          {cert.learningTopics.map((topic, tIdx) => (
                            <li key={tIdx} className="leading-relaxed flex items-start gap-1.5">
                              <span className="text-cyan-500 shrink-0">•</span>
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Footer Card: Verification */}
                  <div className={`pt-3 border-t flex items-center justify-between text-xs ${
                    theme === 'dark' ? 'border-slate-800' : 'border-slate-100'
                  }`}>
                    <div className="flex items-center gap-1.5 font-semibold text-emerald-500 text-[11px]">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>
                        {cert.evidence === 'ADA'
                          ? (lang === 'id' ? 'Kredensial Terverifikasi' : 'Verified Credential')
                          : (lang === 'id' ? 'Program Internal' : 'Internal Program')}
                      </span>
                    </div>

                    <span className={`text-[11px] font-mono ${
                      theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      {cert.period}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredCertifications.length === 0 && (
            <div className={`text-center py-12 rounded-2xl border ${
              theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <Info className="w-8 h-8 mx-auto text-slate-400 mb-2" />
              <p className="text-sm font-semibold">{lang === 'id' ? 'Tidak ada sertifikasi yang cocok' : 'No matching certifications found'}</p>
              <p className="text-xs text-slate-500 mt-1">{lang === 'id' ? 'Coba ubah kata kunci pencarian atau filter kategori.' : 'Try changing search keywords or category filters.'}</p>
            </div>
          )}
        </div>

        {/* 2. Publications Showcase */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="w-5 h-5 text-cyan-500" />
            <h3 className="text-xl font-bold tracking-tight">
              {lang === 'id' ? 'Buku & Karya Publikasi' : 'Authored Books & Publications'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="publications-grid">
            {publicationsData.map((pub) => (
              <div
                key={pub.id}
                id={`pub-card-${pub.id}`}
                className={`p-6 sm:p-7 rounded-2xl border transition-all ${
                  theme === 'dark'
                    ? 'bg-slate-900/60 border-slate-800'
                    : 'bg-white border-slate-200 shadow-xs'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    {lang === 'id' ? pub.type : pub.typeEn}
                  </span>
                </div>

                <h4 className="text-lg sm:text-xl font-bold tracking-tight mb-3 text-slate-900 dark:text-white">
                  {pub.title}
                </h4>

                <p className={`text-xs sm:text-sm leading-relaxed mb-5 ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  {pub.description[lang]}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {pub.topics.map((topic, idx) => (
                    <span
                      key={idx}
                      className={`px-2 py-0.5 rounded text-xs font-mono border ${
                        theme === 'dark'
                          ? 'bg-slate-950 border-slate-800 text-slate-400'
                          : 'bg-slate-100 border-slate-200 text-slate-700'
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

        {/* 3. Education & Honors Combined Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education Timeline */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-5 h-5 text-cyan-500" />
              <h3 className="text-xl font-bold tracking-tight">
                {lang === 'id' ? 'Riwayat Pendidikan Formal' : 'Formal Education'}
              </h3>
            </div>

            <div className="space-y-4" id="education-list">
              {educationData.map((edu) => (
                <div
                  key={edu.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    theme === 'dark'
                      ? 'bg-slate-900/50 border-slate-800'
                      : 'bg-white border-slate-200 shadow-xs'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {edu.institution}
                    </span>
                    <span className="text-xs font-mono text-cyan-500 font-semibold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                      {edu.period}
                    </span>
                  </div>

                  <div className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {edu.degree} — {edu.field}
                  </div>

                  {edu.notes && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {edu.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Honors & Awards */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <Trophy className="w-5 h-5 text-amber-500" />
              <h3 className="text-xl font-bold tracking-tight">
                {lang === 'id' ? 'Prestasi & Penghargaan' : 'Honors & Awards'}
              </h3>
            </div>

            <div className="space-y-4" id="honors-list">
              {honorsData.map((award) => (
                <div
                  key={award.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    theme === 'dark'
                      ? 'bg-slate-900/50 border-slate-800'
                      : 'bg-white border-slate-200 shadow-xs'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">
                      {award.rank}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                    {award.title}
                  </h4>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {award.event}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
