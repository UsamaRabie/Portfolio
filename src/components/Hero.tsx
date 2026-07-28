"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Code2, Folder, Users, CheckCircle } from "lucide-react";
import { Highlight } from "@/types";

interface HeroProps {
  name: string;
  title: string;
  subtitle: string[];
  profileImage: string;
  highlights?: Highlight[];
}

const iconMap: Record<string, React.ElementType> = {
  code: Code2, folder: Folder, users: Users, check: CheckCircle,
};

export default function Hero({ name, title, subtitle, profileImage, highlights }: HeroProps) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!subtitle.length) return;
    const current = subtitle[idx];
    if (!current) return;
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => {
        setText(current.slice(0, charIdx + 1));
        setCharIdx((p) => p + 1);
      }, 80);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setText(current.slice(0, charIdx - 1));
        setCharIdx((p) => p - 1);
      }, 40);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setIdx((p) => (p + 1) % subtitle.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, idx, subtitle]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "var(--hero-bg)" }}
    >
      <div className="noise-overlay absolute inset-0" />

      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, var(--text-primary) 1px, transparent 0)", backgroundSize: "48px 48px" }} />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
        {profileImage && (
          <div className="mb-10 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full" style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))", padding: "2px" }}>
                <div className="absolute -inset-1 rounded-full" style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))", opacity: 0.2, filter: "blur(8px)" }} />
              </div>
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden" style={{ border: "3px solid var(--background)", boxShadow: "var(--shadow-lg)" }}>
                <img src={profileImage} alt={name} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        )}

        <div
          className="inline-block px-4 py-1.5 rounded-full text-xs font-medium mb-6"
          style={{
            background: "var(--primary-light)",
            border: "1px solid rgba(46, 139, 122, 0.2)",
            color: "var(--primary)",
          }}
        >
          {title}
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-[1.1]">
          <span style={{ color: "var(--text-primary)" }}>Hi, I&apos;m </span>
          <span className="bg-gradient-to-r from-[#2e8b7a] via-[#2e8b7a] to-[#c47a3f] bg-clip-text text-transparent">
            {name}
          </span>
        </h1>

        <div className="text-xl sm:text-2xl md:text-3xl mb-12 h-10" style={{ color: "var(--text-secondary)" }}>
          <span>I&apos;m a </span>
          <span
            className="font-semibold border-r-2 pr-1"
            style={{ color: "var(--text-primary)", borderRightColor: "var(--primary)" }}
          >
            {text}
            <span className="animate-pulse">|</span>
          </span>
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-white font-medium transition-all duration-200"
          style={{
            background: "var(--primary)",
            boxShadow: "var(--shadow-md)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--primary-hover)";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "var(--shadow-lg)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--primary)";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "var(--shadow-md)";
          }}
        >
          Explore My Work
          <ArrowDown size={18} />
        </a>

        {highlights && highlights.length > 0 && (
          <div className="mt-16 flex flex-wrap justify-center gap-6 sm:gap-10">
            {highlights.map((h, i) => {
              const Icon = iconMap[h.icon] || Code2;
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--primary-light)" }}>
                    <Icon size={18} style={{ color: "var(--primary)" }} />
                  </div>
                  <div className="text-left">
                    <div className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{h.value}</div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>{h.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-indicator">
        <div className="w-6 h-10 rounded-full border-2 flex items-start justify-center p-1" style={{ borderColor: "var(--muted)" }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--primary)" }} />
        </div>
      </div>
    </section>
  );
}
