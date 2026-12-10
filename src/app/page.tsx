"use client";

import { useState, useEffect } from "react";
import { PortfolioData } from "@/types";
import { getDefaultData, fetchPortfolioData } from "@/lib/data";
import snapshot from "@/data/portfolio-snapshot.json";
import Sidebar from "@/components/Sidebar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Resume from "@/components/Resume";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// The build bakes the live content into the page (scripts/snapshot-data.mjs) so the
// first paint shows the real cards instead of an empty shell. Merge it over the
// defaults so a missing or partial snapshot can never break rendering.
function withDefaults(raw: unknown): PortfolioData {
  const base = getDefaultData();
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Partial<PortfolioData>;
  const resume = (r.resume || {}) as Partial<PortfolioData["resume"]>;
  return {
    ...base,
    ...r,
    personal: { ...base.personal, ...(r.personal || {}) },
    contact: { ...base.contact, ...(r.contact || {}) },
    resume: {
      summary: { ...base.resume.summary, ...(resume.summary || {}) },
      education: { ...base.resume.education, ...(resume.education || {}) },
      experience: { ...base.resume.experience, ...(resume.experience || {}) },
    },
  };
}

export default function Home() {
  const [data, setData] = useState<PortfolioData>(() => withDefaults(snapshot));

  useEffect(() => {
    fetchPortfolioData().then((apiData) => {
      let localData: any = null;
      try {
        const raw = localStorage.getItem("portfolio_data");
        localData = raw ? JSON.parse(raw) : null;
      } catch { /* ignore */ }

      const localTs: number = localData?._timestamp || 0;
      const recent = Date.now() - localTs < 120000;

      let useData: any;
      if (apiData && (!localData || !recent)) {
        useData = apiData;
      } else if (localData) {
        useData = localData;
      } else {
        useData = apiData;
      }

      if (useData) {
        setData(useData);
        localStorage.setItem("portfolio_data", JSON.stringify(useData));
      }
    });
  }, []);

  return (
    <div className="min-h-screen">
      <Sidebar
        name={data.personal.name}
        social={data.social}
        cvUrl={data.personal.cvUrl}
        profileImage={data.personal.profileImage}
        role={data.personal.role}
      />

      <main className="lg:ml-[280px]">
        <Hero
          name={data.personal.name}
          title={data.personal.title}
          subtitle={data.personal.subtitle}
          profileImage={data.personal.profileImage}
          highlights={data.highlights}
        />
        <About
          title={data.personal.title}
          bio={data.personal.bio}
          email={data.personal.email}
          phone={data.personal.phone}
          location={data.personal.location}
          birthday={data.personal.birthday}
          degree={data.personal.degree}
          freelance={data.personal.freelance}
          name={data.personal.name}
          profileImage={data.personal.profileImage}
          activities={data.activities}
          facts={data.facts}
          cvUrl={data.personal.cvUrl}
          social={data.social}
          education={data.personal.education}
          languages={data.personal.languages}
          role={data.personal.role}
        />
        <Skills skills={data.skills} skillCategories={data.skillCategories} />
        <Resume resume={data.resume} />
        <Portfolio projects={data.projects} />
        <Contact
          email={data.contact.email}
          phone={data.contact.phone}
          location={data.contact.location}
          freelance={data.personal.freelance}
        />
      </main>

      <Footer name={data.personal.name} social={data.social} />
    </div>
  );
}
