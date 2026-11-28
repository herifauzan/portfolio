import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { projectsData } from '../data/portfolioData';
import { Project, Language, ThemeMode } from '../types';
import { ProjectModal } from './ProjectModal';
import {
  Search,
  LayoutGrid,
  ListFilter,
  X,
  Building2
} from 'lucide-react';

interface ProjectsSectionProps {
  lang: Language;
  theme: ThemeMode;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  theme
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const categories = [
    { id: 'all', label: { id: 'Semua proyek', en: 'All projects' } },
    { id: 'cloud', label: { id: 'Multi-Cloud & K8s', en: 'Multi-Cloud & K8s' } },
    { id: 'assessment', label: { id: 'Architecture Assessment', en: 'Architecture Assessment' } },
    { id: 'devops', label: { id: 'DevOps & Otomasi', en: 'DevOps & Automation' } },
    { id: 'training', label: { id: 'AI-SDLC & Workshop', en: 'AI-SDLC & Workshop' } },
    { id: 'banking', label: { id: 'Banking & Finance', en: 'Banking & Finance' } },
    { id: 'fullstack', label: { id: 'Enterprise Web & CMS', en: 'Enterprise Web & CMS' } },
    { id: 'ml', label: { id: 'ML & Analytics', en: 'ML & Analytics' } }
  ];

  const popularTechs = [
    'Kubernetes',
    'Microsoft Azure',
    'AWS',
    'Terraform',
    'FinOps',
    'Docker',
    'Python',
    'C# .NET',
    'Prometheus'
  ];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchCategory = selectedCategory === 'all' || project.category === selectedCategory;
      const matchTech =
        !selectedTech ||
        project.techStack.some((t) => t.toLowerCase().includes(selectedTech.toLowerCase()));

      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchCategory && matchTech;

      const matchSearch =
        project.title.toLowerCase().includes(query) ||
        project.titleEn.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.subtitleEn.toLowerCase().includes(query) ||
        project.clientOrOrg.toLowerCase().includes(query) ||
        project.overview.id.toLowerCase().includes(query) ||
        project.overview.en.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query));

      return matchCategory && matchTech && matchSearch;
    });
  }, [selectedCategory, selectedTech, searchQuery]);

  return (
    <section
      id="proyek"
      className={`section-py transition-colors duration-200 ${
        theme === 'dark' ? 'bg-[#090b10] text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (No Eyebrow Pill, Sentence Case, Clean Hierarchy) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-6">
          <div>
            <h2 className="text-fluid-section font-semibold">
              {lang === 'id' ? 'Proyek & Studi Kasus Arsitektur' : 'Projects & Architecture Case Studies'}
            </h2>
            <p className={`mt-2 text-sm sm:text-base max-w-2xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
              {lang === 'id'
                ? 'Implementasi infrastruktur multi-cloud, asesmen perbankan nasional, optimasi biaya FinOps, dan otomasi CI/CD.'
                : 'Enterprise multi-cloud infrastructure, banking core modernization, FinOps cost engineering, and CI/CD automation.'}
            </p>
          </div>

          {/* Search Box & View Mode Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="w-full sm:w-64 relative">
              <Search
                className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                  theme === 'dark' ? 'text-slate-500' : 'text-slate-400'
                }`}
                strokeWidth={1.75}
              />
              <input
                id="project-search-input"
                type="text"
                aria-label={lang === 'id' ? 'Cari proyek' : 'Search projects'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'id' ? 'Cari teknologi atau sektor' : 'Search tech or sector'}
                className={`w-full h-11 sm:h-10 pl-10 pr-9 rounded-lg text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors duration-150 ${
                  theme === 'dark'
                    ? 'bg-[#0e121a] border-white/[0.1] text-slate-200 placeholder:text-slate-500'
                    : 'bg-white border-slate-200 text-slate-800 placeholder:text-slate-400'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="pressable absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
              )}
            </div>

            {/* View Mode Toggle: Grid vs Table */}
            <div
              className={`flex items-center p-1 rounded-lg border shrink-0 self-start sm:self-auto ${
                theme === 'dark' ? 'bg-[#0e121a] border-white/[0.1]' : 'bg-white border-slate-200'
              }`}
            >
              <button
                onClick={() => setViewMode('grid')}
                className={`pressable flex items-center gap-1.5 h-9 px-3 rounded-md text-xs font-medium cursor-pointer ${
                  viewMode === 'grid'
                    ? theme === 'dark'
                      ? 'bg-cyan-400 text-slate-950 font-semibold'
                      : 'bg-slate-900 text-white font-semibold'
                    : theme === 'dark'
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Grid view"
              >
                <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Grid</span>
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`pressable flex items-center gap-1.5 h-9 px-3 rounded-md text-xs font-medium cursor-pointer ${
                  viewMode === 'table'
                    ? theme === 'dark'
                      ? 'bg-cyan-400 text-slate-950 font-semibold'
                      : 'bg-slate-900 text-white font-semibold'
                    : theme === 'dark'
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Matrix table view"
              >
                <ListFilter className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Matrix</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filters (Mobile Horizontal Scroll, Touch-Friendly) */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
          id="project-category-filters"
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`filter-cat-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`pressable h-10 px-3.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer border ${
                  isSelected
                    ? theme === 'dark'
                      ? 'bg-cyan-400 text-slate-950 border-cyan-400 font-semibold'
                      : 'bg-slate-900 text-white border-slate-900 font-semibold'
                    : theme === 'dark'
                    ? 'bg-[#0e121a] border-white/[0.08] text-slate-300 hover:text-white hover:border-white/[0.16]'
                    : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Quick Tech Tag Filters Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-8 text-xs">
          <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>
            {lang === 'id' ? 'Teknologi:' : 'Tech:'}
          </span>
          {popularTechs.map((tech) => {
            const isActive = selectedTech === tech;
            return (
              <button
                key={tech}
                onClick={() => setSelectedTech(isActive ? null : tech)}
                className={`pressable h-8 px-2.5 rounded-md text-xs font-mono border cursor-pointer ${
                  isActive
                    ? theme === 'dark'
                      ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-300'
                      : 'bg-cyan-50 border-cyan-500/50 text-cyan-800'
                    : theme === 'dark'
                    ? 'bg-[#0e121a] border-white/[0.08] text-slate-400 hover:text-slate-200'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {tech}
              </button>
            );
          })}
          {(selectedTech || searchQuery || selectedCategory !== 'all') && (
            <button
              onClick={() => {
                setSelectedTech(null);
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className={`pressable h-8 px-2 text-xs font-medium cursor-pointer ${
                theme === 'dark' ? 'text-cyan-400 hover:underline' : 'text-cyan-700 hover:underline'
              }`}
            >
              {lang === 'id' ? 'Reset filter' : 'Reset filters'}
            </button>
          )}
          <span className={`ml-auto font-mono text-xs tabular-nums ${theme === 'dark' ? 'text-slate-500' : 'text-slate-500'}`}>
            {filteredProjects.length} / {projectsData.length}
          </span>
        </div>

        {/* Projects Content: Grid View or Matrix/Table View */}
        {filteredProjects.length === 0 ? (
          <div
            className={`p-10 text-center rounded-xl border ${
              theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08] text-slate-400' : 'bg-white border-slate-200 text-slate-600'
            }`}
          >
            <p className="font-medium text-sm mb-2">
              {lang === 'id' ? 'Tidak ada proyek yang sesuai dengan filter.' : 'No projects match the selected filters.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedTech(null);
              }}
              className="text-xs font-medium text-cyan-500 underline cursor-pointer"
            >
              {lang === 'id' ? 'Reset semua filter' : 'Reset all filters'}
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            {viewMode === 'grid' ? (
              <motion.div
                key="grid-view"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
                id="projects-grid"
              >
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="@container flex"
                  >
                    <article
                      id={`project-card-${project.id}`}
                      onClick={() => setActiveModalProject(project)}
                      className={`hover-card-surface pressable group w-full rounded-xl border flex flex-col justify-between cursor-pointer overflow-hidden ${
                        theme === 'dark'
                          ? 'bg-[#0e121a] border-white/[0.08] hover:border-white/[0.18] hover:bg-[#121722]'
                          : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                      }`}
                    >
                      <div className="p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`font-mono text-[11px] font-medium ${
                              theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'
                            }`}
                          >
                            {project.categoryLabel[lang]}
                          </span>
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                            }`}
                          >
                            {project.period}
                          </span>
                        </div>

                        <div
                          className={`flex items-center gap-1.5 text-xs mb-1.5 ${
                            theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                          }`}
                        >
                          <Building2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                          <span className="truncate">{project.clientOrOrg}</span>
                        </div>

                        <h3 className="text-base @sm:text-lg font-semibold tracking-tight mb-1.5 group-hover:text-cyan-400 transition-colors duration-150">
                          {lang === 'id' ? project.title : project.titleEn}
                        </h3>
                        <p
                          className={`text-xs sm:text-sm font-medium mb-3 ${
                            theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                          }`}
                        >
                          {lang === 'id' ? project.subtitle : project.subtitleEn}
                        </p>

                        <p
                          className={`text-xs sm:text-sm leading-relaxed line-clamp-3 mb-5 ${
                            theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                          }`}
                        >
                          {project.overview[lang]}
                        </p>

                        {project.metrics.length > 0 && (
                          <div
                            className={`p-3 rounded-lg border mb-4 flex items-center justify-between gap-3 ${
                              theme === 'dark'
                                ? 'bg-[#090b10] border-white/[0.06]'
                                : 'bg-slate-50 border-slate-200'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className={`text-xs font-medium ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                                {project.metrics[0].label[lang]}
                              </div>
                              <div className={`text-[11px] truncate ${theme === 'dark' ? 'text-slate-500' : 'text-slate-500'}`}>
                                {project.metrics[0].description[lang]}
                              </div>
                            </div>
                            <div
                              className={`text-lg font-semibold tabular-nums shrink-0 ${
                                theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'
                              }`}
                            >
                              {project.metrics[0].value}
                            </div>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 4).map((tech, idx) => (
                            <span
                              key={idx}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedTech(tech);
                              }}
                              className={`px-2 py-0.5 rounded text-[11px] font-mono border transition-colors duration-150 ${
                                theme === 'dark'
                                  ? 'bg-[#090b10] border-white/[0.08] text-slate-300 hover:border-cyan-500/40'
                                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-cyan-600/40'
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 4 && (
                            <span
                              className={`px-1.5 py-0.5 text-[11px] font-mono tabular-nums ${
                                theme === 'dark' ? 'text-slate-500' : 'text-slate-500'
                              }`}
                            >
                              +{project.techStack.length - 4}
                            </span>
                          )}
                        </div>
                      </div>

                      <div
                        className={`px-5 sm:px-6 py-3 border-t flex items-center justify-between text-xs font-medium transition-colors duration-150 ${
                          theme === 'dark'
                            ? 'bg-[#0b0e14] border-white/[0.06] text-slate-300 group-hover:text-cyan-400'
                            : 'bg-slate-50 border-slate-200 text-slate-700 group-hover:text-cyan-700'
                        }`}
                      >
                        <span>{lang === 'id' ? 'Detail arsitektur' : 'Architecture blueprint'}</span>
                        <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                          {project.metrics.length} metrics
                        </span>
                      </div>
                    </article>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="table-view"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              >
                {/* Mobile Matrix Cards (< md) */}
                <div className="md:hidden space-y-3">
                  {filteredProjects.map((project) => (
                    <div
                      key={project.id}
                      onClick={() => setActiveModalProject(project)}
                      className={`pressable p-4 rounded-xl border space-y-2.5 cursor-pointer ${
                        theme === 'dark'
                          ? 'bg-[#0e121a] border-white/[0.08] text-slate-200'
                          : 'bg-white border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-semibold text-sm text-cyan-500">
                          {lang === 'id' ? project.title : project.titleEn}
                        </div>
                        {project.metrics[0] && (
                          <span className="font-mono text-xs font-semibold tabular-nums text-emerald-400 shrink-0">
                            {project.metrics[0].value}
                          </span>
                        )}
                      </div>
                      <div className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                        {project.clientOrOrg} • {project.period}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 4).map((tech, i) => (
                          <span
                            key={i}
                            className={`px-1.5 py-0.5 rounded text-[11px] font-mono border ${
                              theme === 'dark'
                                ? 'bg-[#090b10] border-white/[0.08] text-slate-300'
                                : 'bg-slate-100 border-slate-200 text-slate-700'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Architecture Table (>= md) */}
                <div
                  className={`hidden md:block w-full rounded-xl border overflow-hidden ${
                    theme === 'dark' ? 'bg-[#0e121a] border-white/[0.08]' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead
                        className={`border-b text-xs font-mono ${
                          theme === 'dark'
                            ? 'bg-[#0b0e14] border-white/[0.08] text-slate-400'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <tr>
                          <th className="py-3.5 px-4 font-medium">{lang === 'id' ? 'Proyek' : 'Project'}</th>
                          <th className="py-3.5 px-4 font-medium">{lang === 'id' ? 'Sektor / Klien' : 'Sector / Client'}</th>
                          <th className="py-3.5 px-4 font-medium">{lang === 'id' ? 'Kategori' : 'Category'}</th>
                          <th className="py-3.5 px-4 font-medium text-right">{lang === 'id' ? 'Metrik' : 'Metric'}</th>
                          <th className="py-3.5 px-4 font-medium">{lang === 'id' ? 'Teknologi' : 'Tech'}</th>
                        </tr>
                      </thead>
                      <tbody className={theme === 'dark' ? 'divide-y divide-white/[0.06]' : 'divide-y divide-slate-200'}>
                        {filteredProjects.map((project) => (
                          <tr
                            key={project.id}
                            onClick={() => setActiveModalProject(project)}
                            className={`cursor-pointer transition-colors duration-150 ${
                              theme === 'dark'
                                ? 'hover:bg-white/[0.03] text-slate-200'
                                : 'hover:bg-slate-50 text-slate-800'
                            }`}
                          >
                            <td className="py-3.5 px-4">
                              <div className="font-medium text-sm text-cyan-500">
                                {lang === 'id' ? project.title : project.titleEn}
                              </div>
                              <div className="text-xs text-slate-400 line-clamp-1">
                                {lang === 'id' ? project.subtitle : project.subtitleEn}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span className="font-medium">{project.clientOrOrg}</span>
                              <div className="text-xs font-mono text-slate-500 tabular-nums">{project.period}</div>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap font-mono text-xs text-slate-400">
                              {project.categoryLabel[lang]}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap text-right">
                              {project.metrics.length > 0 ? (
                                <div>
                                  <span className="font-semibold tabular-nums text-cyan-500">
                                    {project.metrics[0].value}
                                  </span>
                                  <div className="text-[11px] text-slate-400">
                                    {project.metrics[0].label[lang]}
                                  </div>
                                </div>
                              ) : (
                                <span className="text-slate-500">-</span>
                              )}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex flex-wrap gap-1 max-w-xs">
                                {project.techStack.slice(0, 3).map((tech, i) => (
                                  <span
                                    key={i}
                                    className={`px-1.5 py-0.5 rounded text-[11px] font-mono border ${
                                      theme === 'dark'
                                        ? 'bg-[#090b10] border-white/[0.08] text-slate-300'
                                        : 'bg-slate-100 border-slate-200 text-slate-700'
                                    }`}
                                  >
                                    {tech}
                                  </span>
                                ))}
                                {project.techStack.length > 3 && (
                                  <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                                    +{project.techStack.length - 3}
                                  </span>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={activeModalProject}
        isOpen={Boolean(activeModalProject)}
        onClose={() => setActiveModalProject(null)}
        lang={lang}
        theme={theme}
      />
    </section>
  );
};
