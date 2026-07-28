"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Menu, Download, Home, User, Wrench, FileText, Folder, Mail } from "lucide-react";
import { SocialLink } from "@/types";
import ThemeToggle from "./ThemeToggle";

interface SidebarProps {
  name: string;
  social: SocialLink[];
  cvUrl: string;
  profileImage: string;
  role?: string;
}

const navItems = [
  { label: "Home", href: "#hero", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Skills", href: "#skills", icon: Wrench },
  { label: "Resume", href: "#resume", icon: FileText },
  { label: "Work", href: "#portfolio", icon: Folder },
  { label: "Contact", href: "#contact", icon: Mail },
];

const socialIcons: Record<string, string> = {
  github: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z",
  linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  twitter: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  facebook: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
};

function SocialIcon({ platform }: { platform: string }) {
  const key = platform.toLowerCase();
  const path = socialIcons[key];
  if (path) {
    return <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d={path} /></svg>;
  }
  return <span className="text-[10px] font-bold">{platform.slice(0, 2).toUpperCase()}</span>;
}

export default function Sidebar({ name, social, cvUrl, profileImage, role }: SidebarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    for (const item of navItems) {
      const el = document.querySelector(item.href);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const toggle = useCallback(() => setOpen((p) => !p), []);
  const close = useCallback(() => setOpen(false), []);

  const isActive = (href: string) => active === href;

  return (
    <>
      <button
        onClick={toggle}
        className="lg:hidden fixed top-4 left-4 z-[9999] p-3 rounded-xl shadow-lg transition-all duration-200 active:scale-95"
        style={{
          background: "var(--sidebar-bg)",
          border: "1px solid var(--sidebar-border)",
          color: "var(--sidebar-text-active)",
          boxShadow: "var(--shadow-md)",
        }}
        aria-label="Toggle menu"
      >
        <Menu size={20} />
      </button>

      <nav
        className={`fixed top-0 left-0 h-full w-[280px] z-[9997] flex flex-col transition-all duration-300 ease-in-out lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "var(--sidebar-bg)",
          borderRight: "1px solid var(--sidebar-border)",
        }}
      >
        <div className="flex flex-col h-full">
          <div className="flex flex-col items-center pt-10 pb-6 px-6">
            <div className="relative mb-5">
              <div className="absolute inset-0 rounded-2xl" style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))", padding: "2px" }}>
                <div className="absolute inset-0 rounded-2xl" style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))", opacity: 0.25, filter: "blur(4px)" }} />
              </div>
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden" style={{ border: "2px solid var(--sidebar-bg)", boxShadow: "var(--shadow-md)" }}>
                {profileImage ? (
                  <img src={profileImage} alt={name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-3xl font-bold" style={{ background: "var(--sidebar-bg)", color: "var(--sidebar-text-active)" }}>
                    {name.split(" ").map(n => n[0]).join("")}
                  </div>
                )}
              </div>
            </div>
            <h1 className="text-base font-bold mb-1" style={{ color: "var(--sidebar-text-active)" }}>{name}</h1>
            {role && (
              <span
                className="text-xs font-medium px-3 py-1 rounded-full"
                style={{
                  color: "var(--primary)",
                  background: "var(--primary-light)",
                  border: "1px solid rgba(46, 139, 122, 0.2)",
                }}
              >
                {role}
              </span>
            )}
          </div>

          <div className="flex-1 px-3 overflow-y-auto">
            {navItems.map(({ label, href, icon: Icon }) => {
              const act = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={close}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mb-0.5 relative"
                  style={{
                    color: act ? "var(--sidebar-text-active)" : "var(--sidebar-text)",
                    background: act ? "var(--sidebar-active)" : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (!act) {
                      e.currentTarget.style.background = "var(--sidebar-hover)";
                      e.currentTarget.style.color = "var(--sidebar-text-active)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!act) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "var(--sidebar-text)";
                    }
                  }}
                >
                  {act && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full" style={{ background: "var(--primary)" }} />
                  )}
                  <Icon size={16} style={{ color: act ? "var(--primary)" : "inherit" }} />
                  {label}
                </Link>
              );
            })}
          </div>

          <div className="px-4 pb-5 space-y-3">
            <div className="flex justify-center gap-2">
              {social.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={{
                    background: "var(--sidebar-hover)",
                    border: "1px solid var(--sidebar-border)",
                    color: "var(--sidebar-text)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--primary)";
                    e.currentTarget.style.borderColor = "rgba(46, 139, 122, 0.3)";
                    e.currentTarget.style.background = "var(--sidebar-active)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--sidebar-text)";
                    e.currentTarget.style.borderColor = "var(--sidebar-border)";
                    e.currentTarget.style.background = "var(--sidebar-hover)";
                  }}
                  title={s.platform}
                >
                  <SocialIcon platform={s.platform} />
                </a>
              ))}
            </div>
            <ThemeToggle />
            {cvUrl && (
              <a
                href={cvUrl}
                download
                onClick={close}
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-white text-sm font-medium transition-all duration-200"
                style={{ background: "var(--primary)" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--primary-hover)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "var(--primary)"; }}
              >
                <Download size={15} />
                Download CV
              </a>
            )}
          </div>
        </div>
      </nav>

      {open && (
        <div
          className="lg:hidden fixed inset-0 z-[9996]"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={close}
        />
      )}
    </>
  );
}
