"use client";

import { PortfolioData } from "@/types";
import { GraduationCap, Briefcase, Dot, Sparkles } from "lucide-react";

interface ResumeProps {
  resume: PortfolioData["resume"];
}

function isCurrent(period: string): boolean {
  const lower = period.toLowerCase();
  return lower.includes("present") || lower.includes("current") || lower.includes("now");
}

export default function Resume({ resume }: ResumeProps) {
  return (
    <section id="resume" className="py-24 relative" style={{ background: "var(--surface)" }}>
      <div className="section-container">
        <div className="section-header">
          <h2>
            My <span className="gradient-text">Resume</span>
          </h2>
          <div className="section-divider" />
          <p>Full Stack Developer who has built and shipped real projects for 7 clients and trained 200+ students.</p>
        </div>

        {resume.summary.items.length > 0 && (
          <div className="max-w-4xl mx-auto mb-14">
            <div
              className="p-6 md:p-8 rounded-2xl relative"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              {resume.summary.title && (
                <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                  {resume.summary.title}
                </h3>
              )}
              <div className="space-y-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {resume.summary.items.map((item, i) => (
                  <p key={i}>{item}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        {(resume.education.items.length > 0 || resume.experience.items.length > 0) && (
          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {resume.education.items.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--primary-light)" }}>
                    <GraduationCap size={20} style={{ color: "var(--primary)" }} />
                  </div>
                  <h3 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                    {resume.education.title}
                  </h3>
                </div>
                <div className="relative pl-8 space-y-8">
                  <div className="absolute left-[15px] top-3 bottom-0 w-[2px]" style={{ background: "linear-gradient(180deg, var(--primary), var(--secondary), transparent)" }} />
                  {resume.education.items.map((item, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-8 top-3 w-3.5 h-3.5 rounded-full border-[3px]" style={{ borderColor: "var(--primary)", background: "var(--surface)" }} />
                      <div
                        className="p-5 rounded-xl relative"
                        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                      >
                        <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-xl" style={{ background: "var(--primary)" }} />
                        <div className="flex items-center gap-2 mb-3">
                          {item.period && (
                          <span className="inline-block px-3 py-1 rounded-lg text-xs font-semibold" style={{ background: "var(--primary-light)", color: "var(--primary)" }}>
                            {item.period}
                          </span>
                          )}
                          {isCurrent(item.period) && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold" style={{ background: "rgba(79, 157, 105, 0.12)", color: "var(--success)" }}>
                              <Sparkles size={10} /> Current
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                          {item.institution}
                        </h4>
                        {item.description.length > 0 && (
                          <ul className="space-y-1.5">
                            {item.description.map((desc, j) => (
                              <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                                <Dot size={16} style={{ color: "var(--primary)" }} className="flex-shrink-0 mt-0.5" />
                                {desc}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resume.experience.items.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--primary-light)" }}>
                    <Briefcase size={20} style={{ color: "var(--primary)" }} />
                  </div>
                  <h3 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                    {resume.experience.title}
                  </h3>
                </div>
                <div className="relative pl-8 space-y-8">
                  <div className="absolute left-[15px] top-3 bottom-0 w-[2px]" style={{ background: "linear-gradient(180deg, var(--secondary), var(--primary), transparent)" }} />
                  {resume.experience.items.map((item, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-8 top-3 w-3.5 h-3.5 rounded-full border-[3px]" style={{ borderColor: "var(--secondary)", background: "var(--surface)" }} />
                      <div
                        className="p-5 rounded-xl relative"
                        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
                      >
                        <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-xl" style={{ background: "var(--secondary)" }} />
                        <div className="flex items-center gap-2 mb-3">
                          {item.period && (
                          <span className="inline-block px-3 py-1 rounded-lg text-xs font-semibold" style={{ background: "var(--secondary-light)", color: "var(--secondary)" }}>
                            {item.period}
                          </span>
                          )}
                          {isCurrent(item.period) && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold" style={{ background: "rgba(79, 157, 105, 0.12)", color: "var(--success)" }}>
                              <Sparkles size={10} /> Current
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                          {item.institution}
                        </h4>
                        {item.description.length > 0 && (
                          <ul className="space-y-1.5">
                            {item.description.map((desc, j) => (
                              <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                                <Dot size={16} style={{ color: "var(--secondary)" }} className="flex-shrink-0 mt-0.5" />
                                {desc}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
