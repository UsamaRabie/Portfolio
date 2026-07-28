"use client";

import { useState } from "react";
import { ExternalLink, GitBranch, Pin, Calendar } from "lucide-react";
import { Project } from "@/types";
import { projectIconRegistry } from "@/lib/projectIcons";

interface PortfolioProps {
  projects: Project[];
}

function hasUrl(url?: string) {
  return url && url !== "#" && url.length > 0;
}

function ProjectIcon({ project }: { project: Project }) {
  const IconComponent = project.icon ? projectIconRegistry[project.icon] : null;
  if (IconComponent) return <IconComponent size={48} style={{ color: "var(--primary)", opacity: 0.4 }} />;
  return (
    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold" style={{ background: "var(--primary-light)", color: "var(--primary)" }}>
      {project.title[0]}
    </div>
  );
}

export default function Portfolio({ projects }: PortfolioProps) {
  const [filter, setFilter] = useState("all");
  const categories = [...new Set(projects.map((p) => p.category))];
  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const pinned = projects.filter((p) => p.pinned);
  const featured = pinned.length > 0 ? pinned[0] : projects[0];

  return (
    <section id="portfolio" className="py-24 relative" style={{ background: "var(--background)" }}>
      <div className="section-container">
        <div className="section-header">
          <h2>
            Featured <span className="gradient-text">Work</span>
          </h2>
          <div className="section-divider" />
          <p></p>
        </div>

        {featured && projects.length > 0 && (
          <div className="max-w-5xl mx-auto mb-16">
            <div
              className="rounded-2xl overflow-hidden grid md:grid-cols-5 card-hover"
              style={{ background: "var(--card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-md)" }}
            >
              <div className="md:col-span-2 aspect-video md:aspect-auto flex items-center justify-center p-10" style={{ background: "var(--surface)" }}>
                <ProjectIcon project={featured} />
              </div>
              <div className="md:col-span-3 p-6 md:p-8 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-2">
                  <Pin size={12} style={{ color: "var(--primary)" }} />
                  <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--primary)" }}>Featured Project</span>
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>{featured.title}</h3>
                {featured.year && (
                  <div className="flex items-center gap-1.5 text-xs mb-2" style={{ color: "var(--muted)" }}>
                    <Calendar size={12} />
                    {featured.year}
                    {featured.status && <><span className="mx-1">·</span>{featured.status}</>}
                  </div>
                )}
                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                  {featured.description}
                </p>
                {featured.technologies && featured.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {featured.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[10px] font-medium"
                        style={{ background: "var(--primary-light)", color: "var(--primary)" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-3">
                  {hasUrl(featured.demoUrl) && (
                    <a href={featured.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-xs px-4 py-2">
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                  {hasUrl(featured.githubUrl) && (
                    <a href={featured.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs px-4 py-2">
                      <GitBranch size={14} /> Source
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {["all", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                background: filter === cat ? "var(--primary)" : "transparent",
                color: filter === cat ? "#fff" : "var(--text-secondary)",
                border: filter === cat ? "1px solid var(--primary)" : "1px solid var(--border)",
                boxShadow: filter === cat ? "var(--shadow-sm)" : "none",
              }}
              onMouseEnter={(e) => {
                if (filter !== cat) {
                  e.currentTarget.style.borderColor = "var(--primary)";
                  e.currentTarget.style.color = "var(--text-primary)";
                }
              }}
              onMouseLeave={(e) => {
                if (filter !== cat) {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.color = "var(--text-secondary)";
                }
              }}
            >
              {cat === "all" ? "All Projects" : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {filtered.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="group relative rounded-2xl overflow-hidden"
                style={{ background: "var(--card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-xs)" }}
              >
                <div className="aspect-video flex items-center justify-center relative overflow-hidden" style={{ background: "var(--card)" }}>
                  <ProjectIcon project={project} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-4 gap-2" style={{ background: "linear-gradient(180deg, transparent, rgba(46, 139, 122, 0.9))" }}>
                    {hasUrl(project.demoUrl) && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/20 backdrop-blur-sm text-white text-xs font-medium hover:bg-white/30 transition-all"
                      >
                        <ExternalLink size={13} /> Live Demo
                      </a>
                    )}
                    {hasUrl(project.githubUrl) && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/20 backdrop-blur-sm text-white text-xs font-medium hover:bg-white/30 transition-all"
                      >
                        <GitBranch size={13} /> Source
                      </a>
                    )}
                  </div>
                  {project.pinned && (
                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "var(--primary)" }}>
                      <Pin size={12} className="text-white" />
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--primary)" }}>
                      {project.category}
                    </span>
                    {project.year && (
                      <span className="text-[10px]" style={{ color: "var(--muted)" }}>{project.year}</span>
                    )}
                  </div>
                  <h3 className="font-bold mb-1" style={{ color: "var(--text-primary)" }}>
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-3 line-clamp-2" style={{ color: "var(--text-secondary)" }}>
                    {project.description}
                  </p>
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-1.5 py-0.5 rounded text-[9px] font-medium"
                          style={{ background: "var(--primary-light)", color: "var(--primary)" }}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="text-[9px]" style={{ color: "var(--muted)" }}>+{project.technologies.length - 4}</span>
                      )}
                    </div>
                  )}
                  <div className="flex gap-2 mt-3">
                    {hasUrl(project.demoUrl) && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs font-medium" style={{ color: "var(--primary)" }}>
                        <ExternalLink size={12} /> Demo
                      </a>
                    )}
                    {hasUrl(project.githubUrl) && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs font-medium" style={{ color: "var(--primary)" }}>
                        <GitBranch size={12} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <p className="text-center py-16" style={{ color: "var(--muted)" }}>
            No projects found in this category.
          </p>
        )}
      </div>
    </section>
  );
}
