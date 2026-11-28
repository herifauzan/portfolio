import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { skillGroupsData, languagesSpoken } from '../data/portfolioData';
import { Language, ThemeMode, SkillItem } from '../types';
import {
  Code,
  Cloud,
  Terminal,
  Code2,
  Compass,
  Globe,
  Search,
  Layers,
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
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const shouldReduceMotion = useReducedMotion();

  const getCategoryIcon = (iconName: string, className = 'w-4 h-4') => {
    switch (iconName) {
      case 'Cloud':
        return <Cloud className={className} strokeWidth={1.75} />;
      case 'Terminal':
        return <Terminal className={className} strokeWidth={1.75} />;
      case 'Code2':
        return <Code2 className={className} strokeWidth={1.75} />;
      case 'Compass':
        return <Compass className={className} strokeWidth={1.75} />;
      default:
        return <Code className={className} strokeWidth={1.75} />;
    }
  };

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

  const totalAllSkills = useMemo(() => {
    return skillGroupsData.reduce((acc, g) => acc + g.skills.length, 0);
  }, []);

  return (
    <section
      id="keahlian"
      className={`section-py transition-colors duration-200 ${
        theme === 'dark' ? 'bg-[#090b10] text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-fluid-section font-semibold">
              {lang === 'id' ? 'Keahlian Teknis & Domain' : 'Technical & Domain Expertise'}
            </h2>
            <p className={`mt-2 text-sm sm:text-base max-w-2xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
              {lang === 'id'
                ? 'Pemetaan kompetensi ke dalam arsitektur cloud, DevOps toolchain, bahasa pemrograman, dan konsultasi enterprise.'
                : 'Structured competencies across cloud architecture, DevOps toolchains, languages, and enterprise consulting.'}
            </p>
          </div>

          <div
            className={`grid grid-cols-2 sm:flex sm:items-center gap-4 sm:gap-6 px-4 py-3 rounded-xl border font-mono text-xs tabular-nums ${
              theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-white border-slate-200'
            }`}
          >
            <div>
              <span className="text-slate-400 block text-[11px]">{lang === 'id' ? 'Domain' : 'Domains'}</span>
              <span className="font-semibold text-sm text-cyan-500">4</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">{lang === 'id' ? 'Teknologi' : 'Technologies'}</span>
              <span className="font-semibold text-sm">{totalAllSkills}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">{lang === 'id' ? 'Sertifikasi' : 'Certs'}</span>
              <span className="font-semibold text-sm">13</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">{lang === 'id' ? 'Pengalaman' : 'Experience'}</span>
              <span className="font-semibold text-sm">8+ yr</span>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4 md:mx-0 md:px-0"
            id="skill-category-tabs"
          >
            <button
              id="skill-tab-all"
              onClick={() => setSelectedGroupId('all')}
              className={`pressable h-10 flex items-center gap-2 px-3.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer border ${
                selectedGroupId === 'all'
                  ? theme === 'dark'
                    ? 'bg-cyan-400 text-slate-950 border-cyan-400 font-semibold'
                    : 'bg-slate-900 text-white border-slate-900 font-semibold'
                  : theme === 'dark'
                  ? 'bg-[#0e121a] border-white/[0.08] text-slate-300 hover:text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900'
              }`}
            >
              <Layers className="w-4 h-4" strokeWidth={1.75} />
              <span>{lang === 'id' ? 'Semua' : 'All'}</span>
              <span className="font-mono text-[11px] opacity-75 tabular-nums">{totalAllSkills}</span>
            </button>

            {skillGroupsData.map((group) => {
              const isActive = selectedGroupId === group.id;
              return (
                <button
                  key={group.id}
                  id={`skill-tab-${group.id}`}
                  onClick={() => setSelectedGroupId(group.id || 'all')}
                  className={`pressable h-10 flex items-center gap-2 px-3.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer border ${
                    isActive
                      ? theme === 'dark'
                        ? 'bg-cyan-400 text-slate-950 border-cyan-400 font-semibold'
                        : 'bg-slate-900 text-white border-slate-900 font-semibold'
                      : theme === 'dark'
                      ? 'bg-[#0e121a] border-white/[0.08] text-slate-300 hover:text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {getCategoryIcon(group.iconName, 'w-4 h-4')}
                  <span>{group.category[lang]}</span>
                  <span className="font-mono text-[11px] opacity-75 tabular-nums">{group.skills.length}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" strokeWidth={1.75} />
            <input
              type="text"
              aria-label={lang === 'id' ? 'Cari keahlian teknis' : 'Search technical skills'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Cari keahlian atau stack' : 'Search skill or stack'}
              className={`w-full h-10 pl-10 pr-9 text-xs sm:text-sm rounded-lg border outline-hidden transition-colors duration-150 ${
                theme === 'dark'
                  ? 'bg-[#0e121a] border-white/[0.1] text-slate-200 placeholder-slate-500 focus:border-cyan-500'
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-600'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label="Clear skill search"
                className="pressable absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>

        {/* Categorized Skills */}
        {filteredGroups.length === 0 ? (
          <div
            className={`p-8 text-center rounded-xl border max-w-xl mx-auto ${
              theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-white border-slate-200'
            }`}
          >
            <p className="text-sm text-slate-400 mb-2">
              {lang === 'id' ? 'Tidak ada keahlian yang cocok.' : 'No matching skills found.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedGroupId('all');
              }}
              className="text-xs text-cyan-500 underline font-medium cursor-pointer"
            >
              {lang === 'id' ? 'Reset filter' : 'Reset filter'}
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${selectedGroupId}-${searchQuery ? 'filtered' : 'all'}`}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-12 mb-14"
              id="skills-container"
            >
              {filteredGroups.map((group) => (
                <div key={group.id || group.category.en} className="space-y-4">
                  {/* Category Banner */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-white/[0.08]">
                    <div className="flex items-center gap-2.5">
                      <span className="text-cyan-500">{getCategoryIcon(group.iconName, 'w-5 h-5')}</span>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                        {group.category[lang]}
                      </h3>
                    </div>
                    {group.summary && (
                      <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                        {group.summary[lang]}
                      </p>
                    )}
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {group.skills.map((skill: SkillItem, idx) => (
                      <div
                        key={idx}
                        className={`hover-card-surface p-5 rounded-xl border flex flex-col justify-between ${
                          theme === 'dark'
                            ? 'bg-[#0e121a] border-white/[0.08] hover:border-white/[0.16]'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <h4 className="font-medium text-sm sm:text-base text-slate-900 dark:text-slate-100 leading-snug">
                              {skill.name}
                            </h4>
                            <span className="font-mono text-xs tabular-nums shrink-0 text-slate-400">
                              {skill.experienceYears}
                            </span>
                          </div>

                          {/* Single-accent Progress Track */}
                          <div className="space-y-1.5 mb-3">
                            <div className="flex justify-between text-xs font-mono">
                              <span className="text-slate-400">
                                {lang === 'id' ? 'Kemahiran' : 'Proficiency'}
                              </span>
                              <span className="font-medium tabular-nums text-cyan-500">
                                {skill.level}%
                              </span>
                            </div>
                            <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                              <div
                                className="bg-cyan-500 h-full w-full origin-left rounded-full"
                                style={{ transform: `scaleX(${skill.level / 100})` }}
                              />
                            </div>
                          </div>

                          <p className={`text-xs leading-relaxed mb-3 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                            {skill.description[lang]}
                          </p>
                        </div>

                        {skill.tags && skill.tags.length > 0 && (
                          <div className="pt-2.5 border-t border-slate-200 dark:border-white/[0.06] flex flex-wrap gap-1.5">
                            {skill.tags.map((tag, tIdx) => {
                              const isMatched =
                                searchQuery && tag.toLowerCase().includes(searchQuery.toLowerCase());
                              return (
                                <span
                                  key={tIdx}
                                  className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                                    isMatched
                                      ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40 font-medium'
                                      : theme === 'dark'
                                      ? 'bg-[#090b10] border-white/[0.08] text-slate-400'
                                      : 'bg-slate-50 border-slate-200 text-slate-600'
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
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Languages Spoken Ledger */}
        <div
          className={`p-5 sm:p-7 rounded-xl border ${
            theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5 mb-5">
            <Globe className="w-4 h-4 text-cyan-500 shrink-0" strokeWidth={1.75} />
            <h3 className="font-semibold text-base text-slate-900 dark:text-slate-100">
              {lang === 'id' ? 'Bahasa yang dikuasai' : 'Languages'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {languagesSpoken.map((langItem, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-lg border ${
                  theme === 'dark' ? 'bg-[#090b10] border-white/[0.06]' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-medium text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                    {langItem.name}
                  </span>
                  <span className="text-xs text-cyan-500 font-mono font-medium tabular-nums">
                    {langItem.proficiency}%
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1 rounded-full overflow-hidden mb-1.5">
                  <div
                    className="bg-cyan-500 h-full w-full origin-left rounded-full"
                    style={{ transform: `scaleX(${langItem.proficiency / 100})` }}
                  />
                </div>
                <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  {langItem.level}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
