"use client";

import { useEffect, useRef, useState } from "react";
import { Skill } from "@/types";
import { iconRegistry } from "@/lib/icons";
import { VscJson } from "react-icons/vsc";

interface SkillsProps {
  skills: Skill[];
  skillCategories?: string[];
}

const categoryColors: Record<string, string> = {
  mern: "#2e8b7a",
  frontend: "#c47a3f",
  backend: "#4f9d69",
  programming: "#d89a3d",
};

function getCatColor(cat: string, idx: number): string {
  const palette = ["#2e8b7a", "#c47a3f", "#4f9d69", "#d89a3d", "#b85757", "#7b8a8f"];
  return categoryColors[cat] || palette[idx % palette.length];
}

const getSkillIcon = (skill: Skill) => {
  if (skill.icon && iconRegistry[skill.icon]) {
    const Icon = iconRegistry[skill.icon];
    return <Icon size={28} />;
  }
  const Icon = iconRegistry[skill.name];
  if (Icon) return <Icon size={28} />;

  const lower = skill.name.toLowerCase();
  if (lower.includes("data structure") || lower.includes("oop") || lower.includes("stl")) {
    const CIcn = iconRegistry["C++"];
    return CIcn ? <CIcn size={28} /> : <VscJson size={28} />;
  }
  if (lower.includes("algorithm") || lower.includes("problem")) {
    return <VscJson size={28} />;
  }

  return <VscJson size={28} />;
};

export default function Skills({ skills, skillCategories }: SkillsProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const categories = skillCategories?.length
    ? skillCategories.filter((c) => skills.some((s) => s.category === c))
    : [...new Set(skills.map((s) => s.category))];

  return (
    <section id="skills" className="py-24 relative" style={{ background: "var(--background)" }}>
      <div className="section-container" ref={ref}>
        <div className="section-header">
          <h2>
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="section-divider" />
          <p>Technologies and tools I use to build modern web applications</p>
        </div>

        <div className="space-y-14">
          {categories.map((category, catIdx) => {
            const color = getCatColor(category, catIdx);
            return (
              <div key={category}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-1 h-6 rounded-full" style={{ background: color }} />
                  <h3 className="text-lg font-semibold capitalize" style={{ color: "var(--text-primary)" }}>
                    {category === "mern" ? "MERN Stack" : category}
                  </h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {skills
                    .filter((s) => s.category === category)
                    .map((skill, i) => (
                      <div
                        key={skill.name}
                        className="group relative p-5 rounded-2xl text-center"
                        style={{
                          background: "var(--card)",
                          border: "1px solid var(--border)",
                          boxShadow: "var(--shadow-xs)",
                          opacity: visible ? 1 : 0,
                          transform: visible ? "translateY(0)" : "translateY(30px)",
                          transition: `all 0.5s ease-out ${(catIdx + i) * 0.05}s`,
                        }}
                      >
                        <div
                          className="absolute top-0 left-4 right-4 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{ background: color }}
                        />
                        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `${color}08` }} />

                        <div className="relative flex flex-col items-center gap-3">
                          <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105" style={{ background: `${color}10`, color }}>
                            {getSkillIcon(skill)}
                          </div>
                          <span className="text-sm font-semibold text-center leading-tight" style={{ color: "var(--text-primary)" }}>
                            {skill.name}
                          </span>
                          {skill.level > 0 && (
                            <div className="w-full h-1 rounded-full" style={{ background: "var(--border)" }}>
                              <div
                                className="h-full rounded-full transition-all duration-700"
                                style={{
                                  width: visible ? `${skill.level}%` : "0%",
                                  background: color,
                                  transitionDelay: `${(catIdx + i) * 0.05 + 0.3}s`,
                                }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
