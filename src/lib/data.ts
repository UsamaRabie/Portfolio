import { get, ref, set } from "firebase/database";
import { getDatabase } from "firebase/database";
import { getFirebaseApp } from "./firebase";
import { PortfolioData } from "@/types";

export function getDefaultData(): PortfolioData {
  return {
    personal: {
      name: "", title: "", subtitle: [], email: "", phone: "",
      location: "", birthday: "", degree: "", freelance: "",
      bio: "", profileImage: "", cvUrl: "", education: "",
      languages: [], role: "",
    },
    social: [],
    activities: [],
    facts: [],
    highlights: [],
    skills: [],
    resume: {
      summary: { title: "", items: [] },
      education: { title: "", items: [] },
      experience: { title: "", items: [] },
    },
    projects: [],
    contact: { email: "", phone: "", location: "" },
  };
}

const DATA_PATH = "portfolio/data";

function getDb() {
  return getDatabase(getFirebaseApp());
}

export async function fetchPortfolioData(): Promise<PortfolioData | null> {
  try {
    const db = getDb();
    const snap = await get(ref(db, DATA_PATH));
    if (snap.exists()) return snap.val() as PortfolioData;
    return null;
  } catch (err) {
    console.error("fetchPortfolioData error:", err);
    return null;
  }
}

export async function savePortfolioData(data: PortfolioData): Promise<boolean> {
  try {
    const db = getDb();
    await set(ref(db, DATA_PATH), data);
    return true;
  } catch (err) {
    console.error("savePortfolioData error:", err);
    return false;
  }
}
