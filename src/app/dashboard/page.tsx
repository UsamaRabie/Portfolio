"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { PortfolioData, Project, Skill, SocialLink, Fact, Highlight } from "@/types";
import { getDefaultData, fetchPortfolioData, savePortfolioData } from "@/lib/data";
import { logout, subscribeAuth } from "@/lib/auth";
import ImageUploader from "@/components/ImageUploader";
import { iconList, iconRegistry } from "@/lib/icons";
import { projectIconList, projectIconRegistry } from "@/lib/projectIcons";
import Modal from "@/components/dashboard/Modal";
import ConfirmDialog from "@/components/dashboard/ConfirmDialog";
import ToastContainer, { showToast } from "@/components/dashboard/Toast";
import ThemeToggle from "@/components/ThemeToggle";
import SortableList from "@/components/dashboard/DnDSortable";
import {
  LogOut, Plus, Trash2, Edit3, Menu,
  User, Globe, Award, Wrench, FileText, Folder, Mail,
  ChevronLeft, Upload,
} from "lucide-react";

const tabs = [
  { id: "personal", label: "Personal", icon: User },
  { id: "social", label: "Social", icon: Globe },
  { id: "activities", label: "Activities", icon: Award },
  { id: "facts", label: "Facts", icon: Award },
  { id: "highlights", label: "Highlights", icon: Award },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "resume", label: "Resume", icon: FileText },
  { id: "projects", label: "Projects", icon: Folder },
  { id: "contact", label: "Contact", icon: Mail },
];

const CATEGORY_COLORS: Record<string, string> = {
  mern: "#2e8b7a",
  frontend: "#c47a3f",
  backend: "#4f9d69",
  programming: "#d89a3d",
};

function getCatColor(cat: string, idx: number): string {
  const palette = ["#2e8b7a", "#c47a3f", "#4f9d69", "#d89a3d", "#b85757", "#7b8a8f", "#3ca38e", "#202428"];
  return CATEGORY_COLORS[cat] || palette[idx % palette.length];
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<PortfolioData>(getDefaultData());
  const [activeTab, setActiveTab] = useState("personal");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeAuth((user) => {
      if (!user) router.push("/dashboard/login");
    });
    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    fetchPortfolioData().then((apiData) => {
      if (apiData) {
        setData(apiData);
        localStorage.setItem("portfolio_data", JSON.stringify(apiData));
      } else {
        const saved = localStorage.getItem("portfolio_data");
        if (saved) {
          try { setData(JSON.parse(saved)); } catch { /* ignore */ }
        }
      }
    });
  }, []);

  const persist = useCallback(async (newData: PortfolioData) => {
    setData(newData);
    const stamped = { ...newData, _timestamp: Date.now() };
    localStorage.setItem("portfolio_data", JSON.stringify(stamped));
    const ok = await savePortfolioData(newData);
    if (!ok) showToast("error", "Failed to save to Firebase — check your connection");
  }, []);

  const update = useCallback(<K extends keyof PortfolioData>(section: K, value: PortfolioData[K]) => {
    persist({ ...data, [section]: value });
  }, [data, persist]);

  const handleLogout = async () => {
    await logout();
    router.push("/dashboard/login");
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen flex" style={{ background: "var(--background)" }}>
      {/* Mobile hamburger */}
      <button
        onClick={() => setSidebarOpen((p) => !p)}
        className="lg:hidden fixed top-4 left-4 z-[100] p-2.5 rounded-xl shadow-lg"
        style={{ background: "var(--card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
        aria-label="Toggle menu"
      >
        <Menu size={20} />
      </button>

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={closeSidebar} />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 bg-white dark:bg-gray-900 border-r
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0 lg:w-16"}
        `}
        style={{ borderColor: "var(--border)" }}
      >
        <div className="p-3 border-b min-h-[49px]" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold whitespace-nowrap" style={{ color: "var(--text-primary)" }}>
              {sidebarOpen ? "Dashboard" : "D"}
            </span>
            <button
              onClick={() => setSidebarOpen((p) => !p)}
              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              style={{ color: "var(--muted)" }}
            >
              <ChevronLeft size={16} className={`transition-transform ${!sidebarOpen ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto p-2 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); closeSidebar(); }}
              className={`w-full flex items-center justify-start gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <tab.icon size={16} className="flex-shrink-0" />
              <span className={`${sidebarOpen ? "lg:inline" : "lg:hidden"}`}>{tab.label}</span>
            </button>
          ))}
        </nav>
        <div className="p-2 border-t space-y-2" style={{ borderColor: "var(--border)" }}>
          <ThemeToggle compact={!sidebarOpen} />
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors"
          >
            <LogOut size={14} />
            <span className={`${sidebarOpen ? "lg:inline" : "lg:hidden"}`}>Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-4 pt-16 lg:pt-4 md:p-6 lg:p-8" style={{ minHeight: "100vh" }}>
        <div className="max-w-3xl mx-auto">
          {activeTab === "personal" && <PersonalSection data={data} persist={persist} />}
          {activeTab === "social" && <SocialSection data={data} update={update} />}
          {activeTab === "activities" && <ActivitiesSection data={data} update={update} />}
          {activeTab === "facts" && <FactsSection data={data} update={update} />}
          {activeTab === "highlights" && <HighlightsSection data={data} update={update} />}
          {activeTab === "skills" && <SkillsSection data={data} update={update} />}
          {activeTab === "resume" && <ResumeSection data={data} update={update} />}
          {activeTab === "projects" && <ProjectsSection data={data} update={update} />}
          {activeTab === "contact" && <ContactSection data={data} update={update} />}
        </div>
      </main>
      <ToastContainer />
    </div>
  );
}

/* ─────── Personal ─────── */

function CvUploader({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const uploading = useRef(false);

  const uploadToCloudinary = async (file: File) => {
    if (uploading.current) return;
    uploading.current = true;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "");
    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: "POST", body: formData }
      );
      const data = await res.json();
      if (data.secure_url) onChange(data.secure_url);
    } catch {
      showToast("error", "CV upload failed");
    } finally {
      uploading.current = false;
    }
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadToCloudinary(file);
    e.target.value = "";
  };

  return (
    <div className="flex gap-2">
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder="CV URL or upload..." className="flex-1 px-3 py-2 rounded-lg border text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/30" style={{ background: "var(--background)", borderColor: "var(--border)", color: "var(--text-primary)" }} />
      <button type="button" onClick={() => inputRef.current?.click()} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-white text-xs font-medium btn-primary">
        <Upload size={14} />
        Upload CV
      </button>
      <input ref={inputRef} type="file" accept=".pdf" onChange={handleFile} className="hidden" />
    </div>
  );
}

function PersonalSection({ data, persist }: { data: PortfolioData; persist: (d: PortfolioData) => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ ...data.personal, subtitle: data.personal.subtitle.join(", ") });

  const handleSave = () => {
    persist({ ...data, personal: { ...form, subtitle: form.subtitle.split(", ").filter(Boolean) } });
    setOpen(false);
    showToast("success", "Personal info saved");
  };

  return (
    <SectionCard title="Personal Info" icon={User} onEdit={() => { setForm({ ...data.personal, subtitle: data.personal.subtitle.join(", ") }); setOpen(true); }}>
      <div className="space-y-2 text-sm" style={{ color: "var(--muted)" }}>
        <p><strong style={{ color: "var(--text-primary)" }}>Name:</strong> {data.personal.name}</p>
        <p><strong style={{ color: "var(--text-primary)" }}>Email:</strong> {data.personal.email}</p>
        <p><strong style={{ color: "var(--text-primary)" }}>Phone:</strong> {data.personal.phone}</p>
        <p><strong style={{ color: "var(--text-primary)" }}>Location:</strong> {data.personal.location}</p>
        {data.personal.profileImage && (
          <img src={data.personal.profileImage} alt="" className="w-16 h-16 rounded-lg object-cover mt-2" />
        )}
        {data.personal.cvUrl && (
          <p><strong style={{ color: "var(--text-primary)" }}>CV:</strong> <a href={data.personal.cvUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline text-xs">View CV</a></p>
        )}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Edit Personal Info">
        <div className="space-y-4">
          <ImageUploader value={form.profileImage} onChange={(url) => setForm((f) => ({ ...f, profileImage: url }))} label="Profile Image" />
          {[{key:"name"}, {key:"title"}, {key:"email"}, {key:"phone"}, {key:"location"}, {key:"birthday"}, {key:"degree"}, {key:"freelance", label:"Working Remotely"}, {key:"education"}, {key:"role"}].map(({key, label}) => (
            <Field key={key} label={label || key.charAt(0).toUpperCase() + key.slice(1)}>
              <input type="text" value={(form as any)[key] || ""} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} className="input" />
            </Field>
          ))}
          <Field label="CV URL">
            <CvUploader value={form.cvUrl} onChange={(url) => setForm((f) => ({ ...f, cvUrl: url }))} />
          </Field>
          <Field label="Bio">
            <textarea value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} rows={3} className="input" />
          </Field>
          <Field label="Subtitle (comma separated)">
            <input type="text" value={form.subtitle} onChange={(e) => setForm((f) => ({ ...f, subtitle: e.target.value }))} className="input" />
          </Field>
          <Field label="Languages (comma separated)">
            <input type="text" value={(form.languages || []).join(", ")} onChange={(e) => setForm((f) => ({ ...f, languages: e.target.value.split(", ").filter(Boolean) }))} className="input" />
          </Field>
          <SaveBtn onClick={handleSave} />
        </div>
      </Modal>
    </SectionCard>
  );
}

/* ─────── Social ─────── */

function SocialSection({ data, update }: any) {
  const items: SocialLink[] = data.social;
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [form, setForm] = useState<SocialLink>({ platform: "", url: "", icon: "" });
  const [delIdx, setDelIdx] = useState<number | null>(null);

  const openAdd = () => { setForm({ platform: "", url: "", icon: "" }); setEditIdx(-1); };
  const openEdit = (i: number) => { setForm({ ...items[i] }); setEditIdx(i); };
  const saveItem = () => {
    const u = [...items];
    if (editIdx === -1) u.push(form);
    else if (editIdx !== null) u[editIdx] = form;
    update("social", u);
    setEditIdx(null);
    showToast("success", editIdx === -1 ? "Link added" : "Link updated");
  };
  const deleteItem = () => {
    if (delIdx === null) return;
    update("social", items.filter((_, j) => j !== delIdx));
    setDelIdx(null);
    showToast("success", "Link deleted");
  };

  return (
    <SectionCard title="Social Links" icon={Globe} onAdd={openAdd}>
      <div className="space-y-2">
        {items.map((link, i) => (
          <ItemRow key={i} label={link.platform || "Untitled"} onEdit={() => openEdit(i)} onDelete={() => setDelIdx(i)} />
        ))}
      </div>

      <Modal open={editIdx !== null} onClose={() => setEditIdx(null)} title={editIdx === -1 ? "Add Link" : "Edit Link"}>
        <div className="space-y-4">
          {(["platform", "url", "icon"] as const).map((key) => (
            <Field key={key} label={key.charAt(0).toUpperCase() + key.slice(1)}>
              <input type="text" value={form[key]} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} className="input" />
            </Field>
          ))}
          <SaveBtn onClick={saveItem} />
        </div>
      </Modal>

      <ConfirmDialog
        open={delIdx !== null}
        title="Delete Link"
        message="Are you sure you want to delete this social link?"
        onConfirm={deleteItem}
        onCancel={() => setDelIdx(null)}
      />
    </SectionCard>
  );
}

/* ─────── Activities ─────── */

function ActivitiesSection({ data, update }: any) {
  const items: string[] = data.activities;
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [form, setForm] = useState("");
  const [delIdx, setDelIdx] = useState<number | null>(null);

  const openAdd = () => { setForm(""); setEditIdx(-1); };
  const openEdit = (i: number) => { setForm(items[i]); setEditIdx(i); };
  const saveItem = () => {
    const u = [...items];
    if (editIdx === -1) u.push(form);
    else if (editIdx !== null) u[editIdx] = form;
    update("activities", u);
    setEditIdx(null);
    showToast("success", editIdx === -1 ? "Activity added" : "Activity updated");
  };
  const deleteItem = () => {
    if (delIdx === null) return;
    update("activities", items.filter((_, j) => j !== delIdx));
    setDelIdx(null);
    showToast("success", "Activity deleted");
  };

  return (
    <SectionCard title="Activities" icon={Award} onAdd={openAdd}>
      <div className="space-y-2">
        {items.map((a, i) => (
          <ItemRow key={i} label={a} onEdit={() => openEdit(i)} onDelete={() => setDelIdx(i)} />
        ))}
      </div>

      <Modal open={editIdx !== null} onClose={() => setEditIdx(null)} title={editIdx === -1 ? "Add Activity" : "Edit Activity"}>
        <div className="space-y-4">
          <Field label="Activity">
            <input type="text" value={form} onChange={(e) => setForm(e.target.value)} className="input" />
          </Field>
          <SaveBtn onClick={saveItem} />
        </div>
      </Modal>

      <ConfirmDialog
        open={delIdx !== null}
        title="Delete Activity"
        message="Are you sure you want to delete this activity?"
        onConfirm={deleteItem}
        onCancel={() => setDelIdx(null)}
      />
    </SectionCard>
  );
}

/* ─────── Facts ─────── */

function FactsSection({ data, update }: any) {
  const items: Fact[] = data.facts;
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [form, setForm] = useState<Fact>({ icon: "", value: "", label: "" });
  const [delIdx, setDelIdx] = useState<number | null>(null);

  const openAdd = () => { setForm({ icon: "", value: "", label: "" }); setEditIdx(-1); };
  const openEdit = (i: number) => { setForm({ ...items[i] }); setEditIdx(i); };
  const saveItem = () => {
    const u = [...items];
    if (editIdx === -1) u.push(form);
    else if (editIdx !== null) u[editIdx] = form;
    update("facts", u);
    setEditIdx(null);
    showToast("success", editIdx === -1 ? "Fact added" : "Fact updated");
  };
  const deleteItem = () => {
    if (delIdx === null) return;
    update("facts", items.filter((_, j) => j !== delIdx));
    setDelIdx(null);
    showToast("success", "Fact deleted");
  };

  return (
    <SectionCard title="Facts" icon={Award} onAdd={openAdd}>
      <div className="space-y-2">
        {items.map((f, i) => (
          <ItemRow key={i} label={`${f.label}: ${f.value}`} onEdit={() => openEdit(i)} onDelete={() => setDelIdx(i)} />
        ))}
      </div>

      <Modal open={editIdx !== null} onClose={() => setEditIdx(null)} title={editIdx === -1 ? "Add Fact" : "Edit Fact"}>
        <div className="space-y-4">
          {(["icon", "value", "label"] as const).map((key) => (
            <Field key={key} label={key.charAt(0).toUpperCase() + key.slice(1)}>
              <input type="text" value={form[key]} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} className="input" />
            </Field>
          ))}
          <SaveBtn onClick={saveItem} />
        </div>
      </Modal>

      <ConfirmDialog
        open={delIdx !== null}
        title="Delete Fact"
        message="Are you sure you want to delete this fact?"
        onConfirm={deleteItem}
        onCancel={() => setDelIdx(null)}
      />
    </SectionCard>
  );
}

/* ─────── Highlights ─────── */

function HighlightsSection({ data, update }: any) {
  const items: Highlight[] = data.highlights || [];
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [form, setForm] = useState<Highlight>({ icon: "", value: "", label: "" });
  const [delIdx, setDelIdx] = useState<number | null>(null);

  const openAdd = () => { setForm({ icon: "", value: "", label: "" }); setEditIdx(-1); };
  const openEdit = (i: number) => { setForm({ ...items[i] }); setEditIdx(i); };
  const saveItem = () => {
    const u = [...items];
    if (editIdx === -1) u.push(form);
    else if (editIdx !== null) u[editIdx] = form;
    update("highlights", u);
    setEditIdx(null);
    showToast("success", editIdx === -1 ? "Highlight added" : "Highlight updated");
  };
  const deleteItem = () => {
    if (delIdx === null) return;
    update("highlights", items.filter((_, j) => j !== delIdx));
    setDelIdx(null);
    showToast("success", "Highlight deleted");
  };

  return (
    <SectionCard title="Highlights" icon={Award} onAdd={openAdd}>
      <div className="space-y-2">
        {items.map((h, i) => (
          <ItemRow key={i} label={`${h.value} ${h.label}`} onEdit={() => openEdit(i)} onDelete={() => setDelIdx(i)} />
        ))}
        {items.length === 0 && (
          <p className="text-xs text-center py-4" style={{ color: "var(--muted)" }}>No highlights yet. Add one!</p>
        )}
      </div>

      <Modal open={editIdx !== null} onClose={() => setEditIdx(null)} title={editIdx === -1 ? "Add Highlight" : "Edit Highlight"}>
        <div className="space-y-4">
          {(["icon", "value", "label"] as const).map((key) => (
            <Field key={key} label={key.charAt(0).toUpperCase() + key.slice(1)}>
              <input type="text" value={form[key]} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} className="input" />
            </Field>
          ))}
          <SaveBtn onClick={saveItem} />
        </div>
      </Modal>

      <ConfirmDialog
        open={delIdx !== null}
        title="Delete Highlight"
        message="Are you sure you want to delete this highlight?"
        onConfirm={deleteItem}
        onCancel={() => setDelIdx(null)}
      />
    </SectionCard>
  );
}

/* ─────── Skills ─────── */

function SkillsSection({ data, update }: any) {
  const items: Skill[] = data.skills;
  const categories: string[] = data.skillCategories?.length ? data.skillCategories : [...new Set(items.map((s) => s.category))];
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [form, setForm] = useState<Skill>({ name: "", level: 0, category: categories[0] || "", icon: undefined });
  const [delIdx, setDelIdx] = useState<number | null>(null);
  const [catRename, setCatRename] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");

  const setCategories = (newCats: string[]) => {
    update("skillCategories", newCats);
  };

  const openAdd = () => { setForm({ name: "", level: 0, category: categories[0] || "", icon: undefined }); setEditIdx(-1); };
  const openEdit = (i: number) => { setForm({ ...items[i] }); setEditIdx(i); };
  const saveItem = () => {
    const u = [...items];
    if (editIdx === -1) u.push(form);
    else if (editIdx !== null) u[editIdx] = form;
    update("skills", u);
    setEditIdx(null);
    showToast("success", editIdx === -1 ? "Skill added" : "Skill updated");
  };
  const deleteItem = () => {
    if (delIdx === null) return;
    update("skills", items.filter((_, j) => j !== delIdx));
    setDelIdx(null);
    showToast("success", "Skill deleted");
  };

  const addCategory = () => {
    const name = `category-${categories.length + 1}`;
    setCategories([...categories, name]);
    showToast("success", `Category "${name}" added`);
  };

  const startRename = (old: string) => {
    setCatRename(old);
    setRenameValue(old);
  };

  const confirmRename = () => {
    if (!catRename || !renameValue.trim()) return;
    const newName = renameValue.trim();
    if (newName === catRename) { setCatRename(null); return; }
    setCategories(categories.map((c) => (c === catRename ? newName : c)));
    update("skills", items.map((s) => (s.category === catRename ? { ...s, category: newName } : s)));
    setCatRename(null);
    showToast("success", "Category renamed");
  };

  const deleteCategory = (cat: string) => {
    const count = items.filter((s) => s.category === cat).length;
    if (count > 0) {
      showToast("error", `Remove all ${count} skill(s) in "${cat}" first`);
      return;
    }
    setCategories(categories.filter((c) => c !== cat));
    showToast("success", `Category "${cat}" deleted`);
  };

  const moveCat = (idx: number, dir: -1 | 1) => {
    const to = idx + dir;
    if (to < 0 || to >= categories.length) return;
    const updated = [...categories];
    [updated[idx], updated[to]] = [updated[to], updated[idx]];
    setCategories(updated);
  };

  const grouped = categories.reduce((acc, cat) => {
    const filtered = items.filter((s) => s.category === cat);
    if (filtered.length) acc[cat] = filtered;
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <SectionCard title="Skills" icon={Wrench}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-xs" style={{ color: "var(--muted)" }}>{items.length} skills in {categories.length} categories</p>
          <button onClick={addCategory} className="flex items-center gap-1 text-blue-500 hover:text-blue-600 text-xs font-medium">
            <Plus size={14} /> Add Category
          </button>
        </div>

        {categories.map((cat, catIdx) => {
          const catColor = getCatColor(cat, catIdx);
          const catItems = grouped[cat] || [];
          return (
            <div key={cat} className="rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-5 rounded-full" style={{ background: catColor }} />
                  {catRename === cat ? (
                    <div className="flex items-center gap-1">
                      <input
                        type="text" value={renameValue} autoFocus
                        onChange={(e) => setRenameValue(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter") confirmRename(); if (e.key === "Escape") setCatRename(null); }}
                        className="input text-sm font-bold py-0.5 px-2 w-40"
                      />
                      <button onClick={confirmRename} className="text-blue-500 text-xs font-medium hover:underline">Save</button>
                      <button onClick={() => setCatRename(null)} className="text-gray-400 text-xs hover:underline">Cancel</button>
                    </div>
                  ) : (
                    <>
                      <h4 className="text-sm font-bold capitalize" style={{ color: "var(--text-primary)" }}>{cat}</h4>
                      <span className="text-xs px-1.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500">{items.filter((s) => s.category === cat).length}</span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-0.5">
                  {catIdx > 0 && <button onClick={() => moveCat(catIdx, -1)} className="p-1 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800" title="Move up"><ChevronLeft size={14} className="rotate-90" /></button>}
                  {catIdx < categories.length - 1 && <button onClick={() => moveCat(catIdx, 1)} className="p-1 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800" title="Move down"><ChevronLeft size={14} className="-rotate-90" /></button>}
                  <button onClick={() => startRename(cat)} className="p-1 rounded text-gray-400 hover:text-blue-500 hover:bg-gray-100 dark:hover:bg-gray-800" title="Rename"><Edit3 size={14} /></button>
                  <button onClick={() => deleteCategory(cat)} className="p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20" title="Delete category"><Trash2 size={14} /></button>
                  <button onClick={openAdd} className="p-1 rounded text-gray-400 hover:text-blue-500 hover:bg-gray-100 dark:hover:bg-gray-800" title="Add skill to this category"><Plus size={14} /></button>
                </div>
              </div>

              <SortableList
                items={catItems}
                onChange={(reordered) => {
                  const others = items.filter((s) => s.category !== cat);
                  const all = [...others, ...reordered];
                  const ordered = categories.flatMap((c) => all.filter((s) => s.category === c));
                  update("skills", ordered);
                }}
                getKey={(s) => s.name}
                getLabel={(s) => s.name}
                onEdit={(i) => openEdit(items.indexOf(catItems[i]))}
                onDelete={(i) => setDelIdx(items.indexOf(catItems[i]))}
              />

              {catItems.length === 0 && (
                <p className="text-xs text-center py-4" style={{ color: "var(--muted)" }}>
                  No skills in "{cat}". Click + to add one.
                </p>
              )}
            </div>
          );
        })}

        {categories.length === 0 && (
          <div className="text-center py-10">
            <p className="text-sm mb-3" style={{ color: "var(--muted)" }}>No categories yet. Create your first one!</p>
            <button onClick={addCategory} className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">
              + Create Category
            </button>
          </div>
        )}
      </div>

      <Modal open={editIdx !== null} onClose={() => setEditIdx(null)} title={editIdx === -1 ? "Add Skill" : "Edit Skill"}>
        <div className="space-y-5">
          <div className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: "var(--background)" }}>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
              style={{ background: `${getCatColor(form.category, categories.indexOf(form.category))}15`, color: getCatColor(form.category, categories.indexOf(form.category)) }}>
              {form.icon ? (() => { const Ic = iconRegistry[form.icon]; return Ic ? <Ic size={28} /> : <span>{form.name[0]}</span>; })() : <span>{form.name[0] || "?"}</span>}
            </div>
            <div>
              <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{form.name || "Skill Name"}</p>
              <p className="text-xs" style={{ color: "var(--muted)" }}>{form.category || "category"}</p>
            </div>
          </div>

          <Field label="Name">
            <input type="text" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input" />
          </Field>

          <Field label="Category">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  onClick={() => setForm((f) => ({ ...f, category: cat }))}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    form.category === cat
                      ? "text-white shadow-sm"
                      : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 border"
                  }`}
                  style={form.category === cat ? { background: getCatColor(cat, i) } : { borderColor: "var(--border)" }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Icon">
            <div className="grid grid-cols-8 gap-1.5 max-h-40 overflow-y-auto p-2 rounded-xl border" style={{ borderColor: "var(--border)" }}>
              <button
                onClick={() => setForm((f) => ({ ...f, icon: undefined }))}
                className={`p-2 rounded-lg flex items-center justify-center text-xs transition-all ${
                  !form.icon ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-500/10" : "hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
                title="Auto icon"
              >
                Auto
              </button>
              {iconList.map((icon) => {
                const Ic = iconRegistry[icon];
                return (
                  <button
                    key={icon}
                    onClick={() => setForm((f) => ({ ...f, icon }))}
                    className={`p-2 rounded-lg flex items-center justify-center transition-all ${
                      form.icon === icon ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-500/10" : "hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                    title={icon}
                  >
                    {Ic ? <Ic size={16} /> : <span className="text-[10px]">{icon.slice(0, 2)}</span>}
                  </button>
                );
              })}
            </div>
          </Field>

          <SaveBtn onClick={saveItem} />
        </div>
      </Modal>

      <ConfirmDialog
        open={delIdx !== null}
        title="Delete Skill"
        message="Are you sure you want to delete this skill?"
        onConfirm={deleteItem}
        onCancel={() => setDelIdx(null)}
      />
    </SectionCard>
  );
}

/* ─────── Resume ─────── */

function ResumeSection({ data, update }: any) {
  const resume = data.resume;
  const setResume = (v: any) => update("resume", v);

  const [editTarget, setEditTarget] = useState<{ section: string; idx: number } | null>(null);
  const [editType, setEditType] = useState<"title" | "item" | "summaryItem">("item");
  const [form, setForm] = useState<any>(null);
  const [delTarget, setDelTarget] = useState<{ section: string; idx: number } | null>(null);

  const openEditTitle = (section: string) => {
    setEditType("title");
    setEditTarget({ section, idx: 0 });
    setForm({ value: (resume as any)[section].title });
  };
  const openEditItem = (section: string, idx: number) => {
    if (section === "summary") {
      setEditType("summaryItem");
      setEditTarget({ section, idx });
      setForm({ value: (resume as any)[section].items[idx] });
      return;
    }
    setEditType("item");
    setEditTarget({ section, idx });
    setForm({ ...(resume as any)[section].items[idx] });
  };
  const saveEdit = () => {
    if (!editTarget) return;
    const { section, idx } = editTarget;
    const sec = { ...(resume as any)[section] };
    if (editType === "title") sec.title = form.value;
    else if (editType === "summaryItem") sec.items[idx] = form.value;
    else sec.items[idx] = form;
    setResume({ ...resume, [section]: sec });
    setEditTarget(null);
    showToast("success", "Saved");
  };
  const deleteItem = () => {
    if (!delTarget) return;
    const { section, idx } = delTarget;
    const sec = { ...(resume as any)[section] };
    sec.items = sec.items.filter((_: any, j: number) => j !== idx);
    setResume({ ...resume, [section]: sec });
    setDelTarget(null);
    showToast("success", "Deleted");
  };
  const addItem = (section: string) => {
    const sec = { ...(resume as any)[section] };
    sec.items = [...sec.items, { period: "", institution: "", description: [""] }];
    setResume({ ...resume, [section]: sec });
    showToast("success", "Item added");
  };

  const sectionList = [
    { key: "education", label: "Education" },
    { key: "experience", label: "Experience" },
  ];

  return (
    <SectionCard title="Resume" icon={FileText}>
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Summary</h4>
          <ItemRow label={resume.summary.title} onEdit={() => openEditTitle("summary")} />
          <SortableList
            items={resume.summary.items}
            onChange={(reordered) => setResume({ ...resume, summary: { ...resume.summary, items: reordered } })}
            getKey={(_item: string, i: number) => `summary-${i}`}
            getLabel={(item: string) => item || "(empty)"}
            onEdit={(i) => openEditItem("summary", i)}
            onDelete={(i) => setDelTarget({ section: "summary", idx: i })}
          />
          <AddBtn label="Add Summary Item" onClick={() => {
            const sec = { ...resume.summary };
            sec.items = [...sec.items, ""];
            setResume({ ...resume, summary: sec });
            showToast("success", "Item added");
          }} />
        </div>

        {sectionList.map(({ key, label }) => {
          const sec = resume[key];
          const moveItem = (reordered: any[]) => {
            setResume({ ...resume, [key]: { ...sec, items: reordered } });
          };
          return (
            <div key={key}>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{label}</h4>
                <button onClick={() => openEditTitle(key)} className="text-blue-500 text-xs hover:underline">Edit title</button>
              </div>
              <ItemRow label={sec.title} />
              <SortableList
                items={sec.items}
                onChange={moveItem}
                getKey={(_item: any, i: number) => `${key}-${i}`}
                getLabel={(item: any) => `${item.institution || "Untitled"} (${item.period})`}
                onEdit={(i) => openEditItem(key, i)}
                onDelete={(i) => setDelTarget({ section: key, idx: i })}
              />
              <AddBtn label={`Add ${label} Item`} onClick={() => addItem(key)} />
            </div>
          );
        })}
      </div>

      <Modal open={editTarget !== null} onClose={() => setEditTarget(null)} title="Edit">
        <div className="space-y-4">
          {editType === "title" || editType === "summaryItem" ? (
            <Field label={editType === "title" ? "Title" : "Item"}>
              <input type="text" value={form?.value || ""} onChange={(e) => setForm((f: any) => ({ ...f, value: e.target.value }))} className="input" />
            </Field>
          ) : (
            <>
              <Field label="Period">
                <input type="text" value={form?.period || ""} onChange={(e) => setForm((f: any) => ({ ...f, period: e.target.value }))} className="input" />
              </Field>
              <Field label="Institution">
                <input type="text" value={form?.institution || ""} onChange={(e) => setForm((f: any) => ({ ...f, institution: e.target.value }))} className="input" />
              </Field>
              <Field label="Description (one bullet per line)">
                <textarea rows={6} value={(form?.description || []).join("\n")} onChange={(e) => setForm((f: any) => ({ ...f, description: e.target.value.split("\n").map((line: string) => line.trim()).filter(Boolean) }))} className="input" />
              </Field>
            </>
          )}
          <SaveBtn onClick={saveEdit} />
        </div>
      </Modal>

      <ConfirmDialog
        open={delTarget !== null}
        title="Delete Item"
        message="Are you sure you want to delete this item?"
        onConfirm={deleteItem}
        onCancel={() => setDelTarget(null)}
      />
    </SectionCard>
  );
}

/* ─────── Projects ─────── */

function ProjectsSection({ data, update }: any) {
  const items: Project[] = data.projects;
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [form, setForm] = useState<Project>({ id: "", title: "", description: "", image: "", category: "web", demoUrl: "", githubUrl: "", icon: "Code" });
  const [delIdx, setDelIdx] = useState<number | null>(null);

  const openAdd = () => { setForm({ id: `p-${Date.now()}`, title: "", description: "", image: "", category: "web", demoUrl: "", githubUrl: "", icon: "Code" }); setEditIdx(-1); };
  const openEdit = (i: number) => { setForm({ ...items[i] }); setEditIdx(i); };
  const saveItem = () => {
    const u = [...items];
    if (editIdx === -1) u.push(form);
    else if (editIdx !== null) u[editIdx] = form;
    update("projects", u);
    setEditIdx(null);
    showToast("success", editIdx === -1 ? "Project added" : "Project updated");
  };
  const deleteItem = () => {
    if (delIdx === null) return;
    update("projects", items.filter((_, j) => j !== delIdx));
    setDelIdx(null);
    showToast("success", "Project deleted");
  };

  const moveProject = (reordered: Project[]) => {
    update("projects", reordered);
  };

  const IconComp = form.icon ? projectIconRegistry[form.icon] : null;

  return (
    <SectionCard title="Projects" icon={Folder} onAdd={openAdd}>
      <SortableList
        items={items}
        onChange={moveProject}
        getKey={(p, i) => p.id || `p-${i}`}
        getLabel={(p) => p.title || "Untitled"}
        onEdit={openEdit}
        onDelete={(i) => setDelIdx(i)}
      />

      <Modal open={editIdx !== null} onClose={() => setEditIdx(null)} title={editIdx === -1 ? "Add Project" : "Edit Project"}>
        <div className="space-y-5">
          <div className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: "var(--background)" }}>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl bg-blue-500/10 text-blue-400">
              {IconComp ? <IconComp size={28} /> : <span className="text-lg font-bold">{form.title[0] || "?"}</span>}
            </div>
            <div>
              <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{form.title || "Project Title"}</p>
              <p className="text-xs" style={{ color: "var(--muted)" }}>{form.category}</p>
            </div>
          </div>
          <ImageUploader value={form.image || ""} onChange={(url) => setForm((f) => ({ ...f, image: url }))} label="Project Image" />

          <Field label="Icon">
            <div className="grid grid-cols-8 gap-1.5 max-h-48 overflow-y-auto p-2 rounded-xl border" style={{ borderColor: "var(--border)" }}>
              <button
                onClick={() => setForm((f) => ({ ...f, icon: undefined }))}
                className={`p-2 rounded-lg flex items-center justify-center text-xs transition-all ${
                  !form.icon ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-500/10" : "hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
                title="No icon"
              >
                None
              </button>
              {projectIconList.map((name) => {
                const Ic = projectIconRegistry[name];
                return (
                  <button
                    key={name}
                    onClick={() => setForm((f) => ({ ...f, icon: name }))}
                    className={`p-2 rounded-lg flex items-center justify-center transition-all ${
                      form.icon === name ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-500/10" : "hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                    title={name}
                  >
                    {Ic ? <Ic size={16} /> : <span className="text-[10px]">{name.slice(0, 2)}</span>}
                  </button>
                );
              })}
            </div>
          </Field>

          <Field label="Video URL (mp4)">
            <input type="text" value={form.videoUrl || ""} onChange={(e) => setForm((f) => ({ ...f, videoUrl: e.target.value }))} className="input" placeholder="https://.../demo.mp4" />
          </Field>
          {["title", "description", "category", "demoUrl", "githubUrl", "year", "status"].map((field) => (
            <Field key={field} label={field.charAt(0).toUpperCase() + field.slice(1)}>
              <input type="text" value={(form as any)[field] || ""} onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))} className="input" />
            </Field>
          ))}
          <Field label="Technologies (comma separated)">
            <input type="text" value={(form.technologies || []).join(", ")} onChange={(e) => setForm((f) => ({ ...f, technologies: e.target.value.split(", ").filter(Boolean) }))} className="input" />
          </Field>
          <Field label="Pinned">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={!!form.pinned} onChange={(e) => setForm((f) => ({ ...f, pinned: e.target.checked }))} className="w-4 h-4 rounded" style={{ accentColor: "var(--primary)" }} />
              <span className="text-sm" style={{ color: "var(--text-secondary)" }}>Show as featured project</span>
            </label>
          </Field>
          <SaveBtn onClick={saveItem} />
        </div>
      </Modal>

      <ConfirmDialog
        open={delIdx !== null}
        title="Delete Project"
        message="Are you sure you want to delete this project?"
        onConfirm={deleteItem}
        onCancel={() => setDelIdx(null)}
      />
    </SectionCard>
  );
}

/* ─────── Contact ─────── */

function ContactSection({ data, update }: any) {
  const c = data.contact;
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ ...c });

  const handleSave = () => {
    update("contact", form);
    setOpen(false);
    showToast("success", "Contact info saved");
  };

  return (
    <SectionCard title="Contact Info" icon={Mail} onEdit={() => { setForm({ ...c }); setOpen(true); }}>
      <div className="space-y-2 text-sm" style={{ color: "var(--muted)" }}>
        <p><strong style={{ color: "var(--text-primary)" }}>Email:</strong> {c.email}</p>
        <p><strong style={{ color: "var(--text-primary)" }}>Phone:</strong> {c.phone}</p>
        <p><strong style={{ color: "var(--text-primary)" }}>Location:</strong> {c.location}</p>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Edit Contact Info">
        <div className="space-y-4">
          {["email", "phone", "location"].map((key) => (
            <Field key={key} label={key.charAt(0).toUpperCase() + key.slice(1)}>
              <input type="text" value={(form as any)[key]} onChange={(e) => setForm((f: any) => ({ ...f, [key]: e.target.value }))} className="input" />
            </Field>
          ))}
          <SaveBtn onClick={handleSave} />
        </div>
      </Modal>
    </SectionCard>
  );
}

/* ─────── Shared UI ─────── */

function SectionCard({ title, icon: Icon, children, onEdit, onAdd }: { title: string; icon: React.ElementType; children: React.ReactNode; onEdit?: () => void; onAdd?: () => void }) {
  return (
    <div className="rounded-xl border overflow-hidden" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
      <div className="flex items-center justify-between px-5 py-3.5 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-2.5">
          <Icon size={16} className="text-blue-500" />
          <h2 className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>{title}</h2>
        </div>
        <div className="flex gap-1">
          {onAdd && (
            <button onClick={onAdd} className="p-1.5 rounded-lg text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors" title="Add">
              <Plus size={16} />
            </button>
          )}
          {onEdit && (
            <button onClick={onEdit} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" title="Edit">
              <Edit3 size={16} />
            </button>
          )}
        </div>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function ItemRow({ label, onEdit, onDelete }: { label: string; onEdit?: () => void; onDelete?: () => void }) {
  return (
    <div className="flex items-center justify-between py-2 px-3 rounded-lg" style={{ background: "var(--background)" }}>
      <span className="text-sm truncate" style={{ color: "var(--text-primary)" }}>{label}</span>
      <div className="flex gap-1 flex-shrink-0 ml-2">
        {onEdit && (
          <button onClick={onEdit} className="p-1 rounded text-gray-400 hover:text-blue-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <Edit3 size={14} />
          </button>
        )}
        {onDelete && (
          <button onClick={onDelete} className="p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium mb-1" style={{ color: "var(--text-primary)" }}>{label}</label>
      {children}
    </div>
  );
}

function SaveBtn({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
    >
      Save
    </button>
  );
}

function AddBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 text-blue-500 hover:text-blue-600 text-sm font-medium transition-colors mt-2"
    >
      <Plus size={14} />
      {label}
    </button>
  );
                            }
