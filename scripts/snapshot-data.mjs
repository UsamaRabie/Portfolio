// Runs before `next build` (see the "prebuild" script in package.json).
//
// The site renders its content from Firebase Realtime Database at runtime, which
// means a visitor on a slow connection sees an empty page until the request comes
// back. To make the first paint carry the real content, we fetch the same data at
// build time and bake it into the page as the initial state. The client still
// fetches from Firebase after mount, so edits made in the dashboard reach the live
// site exactly as before; the baked snapshot only covers the first paint and the
// case where Firebase cannot be reached at all.
//
// The snapshot is a build artifact. It is refreshed on every build, and if the
// fetch fails the previous snapshot is kept so a build never breaks on a network
// blip.

import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname } from "node:path";

const DATABASE_URL =
  process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL ||
  "https://portfolio-60088-default-rtdb.firebaseio.com";

const DATA_PATH = "/portfolio/data.json";
const OUT_FILE = "src/data/portfolio-snapshot.json";

mkdirSync(dirname(OUT_FILE), { recursive: true });

try {
  const res = await fetch(`${DATABASE_URL}${DATA_PATH}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("unexpected payload shape");
  }
  writeFileSync(OUT_FILE, JSON.stringify(data));
  const projects = Array.isArray(data.projects) ? data.projects.length : 0;
  console.log(`[snapshot] wrote ${OUT_FILE} (${projects} projects)`);
} catch (err) {
  if (existsSync(OUT_FILE)) {
    console.warn(
      `[snapshot] fetch failed (${err.message}); keeping the committed snapshot`
    );
  } else {
    console.warn(`[snapshot] fetch failed (${err.message}); writing empty snapshot`);
    writeFileSync(OUT_FILE, JSON.stringify({}));
  }
}
