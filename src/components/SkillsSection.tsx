import React, { useState, useMemo } from 'react';
import { skillGroupsData, languagesSpoken } from '../data/portfolioData';
import { Language, ThemeMode, SkillGroup, SkillItem } from '../types';
import {
  Code,
  Cloud,
  Terminal,
  Code2,
  Compass,
  Globe,
  Sparkles,
  Search,
  CheckCircle2,
  Layers,
  Cpu,
  ShieldCheck,
  Zap,
  TrendingUp,
  X
} from 'lucide-react';

interface SkillsSectionProps {
  lang: Language;
  theme: ThemeMode;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  lang,
  theme
}) => {
  // 'all' or group id: 'cloud-architecture' | 'devops-tools' | 'languages' | 'enterprise-consulting'
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getCategoryIcon = (iconName: string, className = 'w-5 h-5') => {
    switch (iconName) {
      case 'Cloud':
        return <Cloud className={className} />;
      case 'Terminal':
        return <Terminal className={className} />;
      case 'Code2':
        return <Code2 className={className} />;
      case 'Compass':
        return <Compass className={className} />;
      default:
        return <Code className={className} />;
    }
  };

  const getCategoryColor = (groupId?: string) => {
    switch (groupId) {
      case 'cloud-architecture':
        return {
          badge: 'bg-sky-500/10 text-sky-500 dark:text-sky-400 border-sky-500/20',
          gradient: 'from-sky-500 to-blue-600',
          activeTab: 'bg-sky-500 text-slate-950 shadow-sky-500/20',
          border: 'hover:border-sky-500/50',
          tag: 'bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/20'
        };
      case 'devops-tools':
        return {
          badge: 'bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border-indigo-500/20',
          gradient: 'from-indigo-500 to-purple-600',
          activeTab: 'bg-indigo-500 text-slate-950 shadow-indigo-500/20',
          border: 'hover:border-indigo-500/50',
          tag: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/20'
        };
      case 'languages':
        return {
          badge: 'bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border-emerald-500/20',
          gradient: 'from-emerald-500 to-teal-600',
          activeTab: 'bg-emerald-500 text-slate-950 shadow-emerald-500/20',
          border: 'hover:border-emerald-500/50',
          tag: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/20'
        };
      case 'enterprise-consulting':
        return {
          badge: 'bg-amber-500/10 text-amber-500 dark:text-amber-400 border-amber-500/20',
          gradient: 'from-amber-500 to-orange-600',
          activeTab: 'bg-amber-500 text-slate-950 shadow-amber-500/20',
          border: 'hover:border-amber-500/50',
          tag: 'bg-amber-500/10 text-amber-600 dark:text-amber-300 border-amber-500/20'
        };
      default:
        return {
          badge: 'bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border-cyan-500/20',
          gradient: 'from-cyan-500 to-blue-600',
          activeTab: 'bg-cyan-500 text-slate-950 shadow-cyan-500/20',
          border: 'hover:border-cyan-500/50',
          tag: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border-cyan-500/20'
        };
    }
  };

  // Filter groups and skills based on category selection and search query
  const filteredGroups = useMemo(() => {
    let groups = skillGroupsData;

    if (selectedGroupId !== 'all') {
      groups = groups.filter((g) => g.id === selectedGroupId);
    }

    if (!searchQuery.trim()) {
      return groups;
    }

    const q = searchQuery.toLowerCase();
    return groups
      .map((group) => {
        const matchingSkills = group.skills.filter((skill) => {
          const matchName = skill.name.toLowerCase().includes(q);
          const matchDesc = skill.description[lang].toLowerCase().includes(q);
          const matchTags = skill.tags?.some((t) => t.toLowerCase().includes(q)) ?? false;
          return matchName || matchDesc || matchTags;
        });

        return {
          ...group,
          skills: matchingSkills
        };
      })
      .filter((group) => group.skills.length > 0);
  }, [selectedGroupId, searchQuery, lang]);

  const totalFilteredSkills = useMemo(() => {
    return filteredGroups.reduce((acc, g) => acc + g.skills.length, 0);
  }, [filteredGroups]);

  const totalAllSkills = useMemo(() => {
    return skillGroupsData.reduce((acc, g) => acc + g.skills.length, 0);
  }, []);

  return (
    <section
      id="keahlian"
      className={`py-20 md:py-28 transition-colors ${
        theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50/70 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold text-cyan-500 bg-cyan-500/10 border border-cyan-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'Kompetensi & Spesialisasi' : 'Competencies & Specializations'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {lang === 'id' ? 'Keahlian Teknis & Domain' : 'Technical & Domain Expertise'}
          </h2>
          <p className={`mt-3 text-sm sm:text-base leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            {lang === 'id'
              ? 'Pengelompokan kompetensi mendalam yang terstruktur secara spesifik ke dalam Cloud Architecture, DevOps Tools, Languages & Frameworks, serta Konsultasi Arsitektur Enterprise.'
              : 'Structured competency mapping specifically categorized into Cloud Architecture, DevOps Tools, Programming Languages, and Enterprise Consulting.'}
          </p>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto mb-10 text-xs">
          <div className={`p-3.5 rounded-xl border text-center ${
            theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-2xs'
          }`}>
            <span className="block text-2xl font-black text-cyan-500">4</span>
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {lang === 'id' ? 'Kategori Spesialis' : 'Domain Categories'}
            </span>
          </div>
          <div className={`p-3.5 rounded-xl border text-center ${
            theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-2xs'
          }`}>
            <span className="block text-2xl font-black text-indigo-500">{totalAllSkills}</span>
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {lang === 'id' ? 'Teknologi Terpetakan' : 'Mastered Technologies'}
            </span>
          </div>
          <div className={`p-3.5 rounded-xl border text-center ${
            theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-2xs'
          }`}>
            <span className="block text-2xl font-black text-emerald-500">13</span>
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {lang === 'id' ? 'Sertifikasi Resmi' : 'Certifications'}
            </span>
          </div>
          <div className={`p-3.5 rounded-xl border text-center ${
            theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200 shadow-2xs'
          }`}>
            <span className="block text-2xl font-black text-amber-500">8+ Thn</span>
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {lang === 'id' ? 'Pengalaman Industri' : 'Industry Experience'}
            </span>
          </div>
        </div>

        {/* Category Filter Tabs & Quick Search */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2" id="skill-category-tabs">
            <button
              id="skill-tab-all"
              onClick={() => setSelectedGroupId('all')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedGroupId === 'all'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-bold'
                  : theme === 'dark'
                  ? 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                  : 'bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-100 shadow-2xs'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>{lang === 'id' ? 'Semua Kategori' : 'All Categories'}</span>
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-slate-950/20 dark:bg-white/20">
                {totalAllSkills}
              </span>
            </button>

            {skillGroupsData.map((group) => {
              const isActive = selectedGroupId === group.id;
              const colorStyle = getCategoryColor(group.id);

              return (
                <button
                  key={group.id}
                  id={`skill-tab-${group.id}`}
                  onClick={() => setSelectedGroupId(group.id || 'all')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? `${colorStyle.activeTab} font-bold shadow-md`
                      : theme === 'dark'
                      ? 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                      : 'bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-100 shadow-2xs'
                  }`}
                >
                  {getCategoryIcon(group.iconName, 'w-4 h-4')}
                  <span>{group.category[lang]}</span>
                  <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-slate-950/20 dark:bg-white/20">
                    {group.skills.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Instant Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Cari teknologi (e.g. Kubernetes, Azure, Python, Terraform)...' : 'Search skills (e.g. Kubernetes, Azure, Python, Terraform)...'}
              className={`w-full pl-10 pr-9 py-2 text-xs sm:text-sm rounded-xl border transition-colors outline-hidden ${
                theme === 'dark'
                  ? 'bg-slate-900/80 border-slate-800 text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 shadow-2xs'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Categorized Skills Render */}
        {filteredGroups.length === 0 ? (
          <div className={`p-8 text-center rounded-2xl border max-w-xl mx-auto ${
            theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <p className="text-sm text-slate-400 mb-2">
              {lang === 'id' ? 'Tidak ditemukan keahlian yang sesuai dengan kata kunci pencarian.' : 'No skills found matching your search query.'}
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedGroupId('all'); }}
              className="text-xs text-cyan-500 underline font-semibold cursor-pointer"
            >
              {lang === 'id' ? 'Reset filter pencarian' : 'Reset search filter'}
            </button>
          </div>
        ) : (
          <div className="space-y-12 mb-16" id="skills-container">
            {filteredGroups.map((group) => {
              const colorStyle = getCategoryColor(group.id);

              return (
                <div key={group.id || group.category.en} className="space-y-4">
                  {/* Category Group Header Banner */}
                  <div className={`p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    theme === 'dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl border ${colorStyle.badge}`}>
                        {getCategoryIcon(group.iconName, 'w-5 h-5')}
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <span>{group.category[lang]}</span>
                          <span className="text-xs font-mono font-normal opacity-70 px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800">
                            {group.skills.length} {lang === 'id' ? 'keahlian' : 'skills'}
                          </span>
                        </h3>
                        {group.summary && (
                          <p className={`text-xs mt-0.5 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                            {group.summary[lang]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {group.skills.map((skill: SkillItem, idx) => (
                      <div
                        key={idx}
                        className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                          theme === 'dark'
                            ? `bg-slate-900/40 border-slate-800/90 ${colorStyle.border} hover:bg-slate-900/70`
                            : `bg-white border-slate-200 ${colorStyle.border} hover:shadow-md`
                        }`}
                      >
                        <div>
                          {/* Header row: Skill Name & Exp */}
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                              {skill.name}
                            </h4>
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold shrink-0 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                              {skill.experienceYears}
                            </span>
                          </div>

                          {/* Progress Bar & Proficiency Score */}
                          <div className="space-y-1 mb-3">
                            <div className="flex justify-between text-[11px] font-mono">
                              <span className="text-slate-400">{lang === 'id' ? 'Tingkat Kemahiran' : 'Proficiency'}</span>
                              <span className="font-bold text-cyan-500 dark:text-cyan-400">{skill.level}%</span>
                            </div>
                            <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                              <div
                                className={`bg-gradient-to-r ${colorStyle.gradient} h-full rounded-full transition-all duration-700`}
                                style={{ width: `${skill.level}%` }}
                              />
                            </div>
                          </div>

                          {/* Description */}
                          <p className={`text-xs leading-relaxed mb-3 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                            {skill.description[lang]}
                          </p>
                        </div>

                        {/* Tech Tag Pills for Rapid Scannability */}
                        {skill.tags && skill.tags.length > 0 && (
                          <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-1.5">
                            {skill.tags.map((tag, tIdx) => {
                              const isMatched = searchQuery && tag.toLowerCase().includes(searchQuery.toLowerCase());
                              return (
                                <span
                                  key={tIdx}
                                  className={`text-[10px] font-mono px-2 py-0.5 rounded-md border transition-colors ${
                                    isMatched
                                      ? 'bg-amber-400/20 text-amber-500 dark:text-amber-300 border-amber-400/40 font-bold'
                                      : colorStyle.tag
                                  }`}
                                >
                                  {tag}
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Languages Spoken Grid */}
        <div className="max-w-4xl mx-auto">
          <div className={`p-6 sm:p-8 rounded-2xl border ${
            theme === 'dark' ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
          }`}>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                  {lang === 'id' ? 'Kemampuan Bahasa (Languages Spoken)' : 'Languages Spoken'}
                </h3>
                <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  {lang === 'id' ? 'Komunikasi profesional multi-bahasa untuk kolaborasi global dan regional' : 'Multilingual communication for global & regional enterprise engagements'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {languagesSpoken.map((langItem, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border ${
                    theme === 'dark' ? 'bg-slate-950/60 border-slate-800/80' : 'bg-slate-50/80 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                      {langItem.name}
                    </span>
                    <span className="text-xs text-cyan-500 font-mono font-bold">
                      {langItem.proficiency}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1 rounded-full overflow-hidden mb-1.5">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full"
                      style={{ width: `${langItem.proficiency}%` }}
                    />
                  </div>
                  <div className={`text-[11px] ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                    {langItem.level}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

