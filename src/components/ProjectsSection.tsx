import React, { useState, useMemo } from 'react';
import { projectsData } from '../data/portfolioData';
import { Project, Language, ThemeMode } from '../types';
import { ProjectModal } from './ProjectModal';
import {
  Layers,
  Search,
  Filter,
  ArrowUpRight,
  TrendingUp,
  Cloud,
  Terminal,
  Database,
  Code2,
  Sparkles,
  ChevronRight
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
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: { id: 'Semua Proyek', en: 'All Projects' } },
    { id: 'cloud', label: { id: 'Multi-Cloud & K8s', en: 'Multi-Cloud & K8s' } },
    { id: 'assessment', label: { id: 'Architecture Assessment', en: 'Architecture Assessment' } },
    { id: 'devops', label: { id: 'DevOps & Otomasi', en: 'DevOps & Automation' } },
    { id: 'training', label: { id: 'AI-SDLC & Workshop', en: 'AI-SDLC & Workshop' } },
    { id: 'banking', label: { id: 'Banking & Finance', en: 'Banking & Finance' } },
    { id: 'fullstack', label: { id: 'Enterprise Web & CMS', en: 'Enterprise Web & CMS' } },
    { id: 'ml', label: { id: 'ML & Analytics', en: 'ML & Analytics' } },
  ];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchCategory = selectedCategory === 'all' || project.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchCategory;

      const matchSearch =
        project.title.toLowerCase().includes(query) ||
        project.titleEn.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.subtitleEn.toLowerCase().includes(query) ||
        project.clientOrOrg.toLowerCase().includes(query) ||
        project.overview.id.toLowerCase().includes(query) ||
        project.overview.en.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query));

      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="proyek"
      className={`py-20 md:py-28 transition-colors ${
        theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50/70 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-cyan-500 bg-cyan-500/10 border border-cyan-500/20 mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Showcase Portofolio' : 'Portfolio Showcase'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {lang === 'id' ? 'Proyek & Studi Kasus Arsitektur' : 'Projects & Architecture Case Studies'}
            </h2>
            <p className={`mt-2 text-base max-w-2xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
              {lang === 'id'
                ? 'Koleksi implementasi sistem enterprise skala besar: multi-cloud infrastructure, migrasi banking, FinOps cost optimization, dan continuous delivery pipelines.'
                : 'Selected real-world enterprise engagements: high-scale multi-cloud infrastructure, banking core modernization, FinOps cost engineering, and resilient DevOps automation.'}
            </p>
          </div>

          {/* Search Box */}
          <div className="w-full md:w-72 relative">
            <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              theme === 'dark' ? 'text-slate-500' : 'text-slate-400'
            }`} />
            <input
              id="project-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Cari teknologi / proyek...' : 'Search tech / project...'}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${
                theme === 'dark'
                  ? 'bg-slate-900/80 border-slate-800 text-slate-200 placeholder:text-slate-500'
                  : 'bg-white border-slate-200 text-slate-800 placeholder:text-slate-400 shadow-xs'
              }`}
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none" id="project-category-filters">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`filter-cat-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                    : theme === 'dark'
                    ? 'bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                    : 'bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-100 shadow-2xs'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className={`p-12 text-center rounded-2xl border ${
            theme === 'dark' ? 'bg-slate-900/30 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
          }`}>
            <Search className="w-8 h-8 mx-auto mb-3 opacity-50" />
            <p className="font-medium text-base mb-1">
              {lang === 'id' ? 'Tidak ada proyek yang sesuai dengan pencarian' : 'No projects found matching your search'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 text-xs font-semibold text-cyan-500 underline cursor-pointer"
            >
              {lang === 'id' ? 'Reset filter dan pencarian' : 'Reset filters and search'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="projects-grid">
            {filteredProjects.map((project) => {
              return (
                <div
                  key={project.id}
                  id={`project-card-${project.id}`}
                  onClick={() => setActiveModalProject(project)}
                  className={`group relative rounded-2xl border transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden ${
                    theme === 'dark'
                      ? 'bg-slate-900/60 border-slate-800/90 hover:border-cyan-500/50 hover:bg-slate-900/90 hover:shadow-xl hover:shadow-cyan-950/20'
                      : 'bg-white border-slate-200/90 hover:border-cyan-500/60 hover:shadow-xl hover:shadow-slate-200/80'
                  }`}
                >
                  {/* Top Bar inside Card */}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
                        {project.categoryLabel[lang]}
                      </span>
                      <span className={`text-xs font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                        {project.period}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-1.5 group-hover:text-cyan-500 transition-colors">
                      {lang === 'id' ? project.title : project.titleEn}
                    </h3>
                    <p className={`text-xs sm:text-sm font-medium mb-3 ${theme === 'dark' ? 'text-cyan-400/90' : 'text-cyan-700'}`}>
                      {lang === 'id' ? project.subtitle : project.subtitleEn}
                    </p>

                    <p className={`text-xs sm:text-sm leading-relaxed line-clamp-3 mb-5 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      {project.overview[lang]}
                    </p>

                    {/* Primary Highlight Metric */}
                    {project.metrics.length > 0 && (
                      <div className={`p-3 rounded-xl border mb-5 flex items-center justify-between ${
                        theme === 'dark' ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}>
                        <div>
                          <div className={`text-xs font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                            {project.metrics[0].label[lang]}
                          </div>
                          <div className={`text-xs ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                            {project.metrics[0].description[lang]}
                          </div>
                        </div>
                        <div className="text-xl font-black text-cyan-500 dark:text-cyan-400 ml-2">
                          {project.metrics[0].value}
                        </div>
                      </div>
                    )}

                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {project.techStack.slice(0, 4).map((tech, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-0.5 rounded text-xs font-mono font-normal border ${
                            theme === 'dark'
                              ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                              : 'bg-slate-100 border-slate-200 text-slate-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className={`px-1.5 py-0.5 text-xs font-mono ${
                          theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                        }`}>
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className={`px-6 py-3.5 border-t flex items-center justify-between text-xs font-semibold transition-colors ${
                    theme === 'dark'
                      ? 'bg-slate-950/40 border-slate-800/80 group-hover:bg-cyan-950/20 text-cyan-400'
                      : 'bg-slate-50/80 border-slate-200 group-hover:bg-cyan-50/50 text-cyan-700'
                  }`}>
                    <span>{lang === 'id' ? 'Buka Detail Arsitektur' : 'View Case Study Details'}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              );
            })}
          </div>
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
