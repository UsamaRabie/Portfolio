"use client";

import { useState } from "react";
import { MapPin, Mail, Phone, Send, Sparkles, MessageCircle, CheckCircle, XCircle } from "lucide-react";

interface ContactProps {
  email: string;
  phone: string;
  location: string;
  freelance?: string;
}

export default function Contact({ email, phone, location, freelance }: ContactProps) {
  const [form, setForm] = useState({ name: "", message: "" });
  const [sent, setSent] = useState(false);

  const cleanPhone = phone.replace(/[^0-9]/g, "").replace(/^0+/, "");
  const waNumber = "20" + cleanPhone;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waText = `👋 Hello, I'm ${form.name}.\n\n${form.message}`;
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, "_blank");
    setSent(true);
    setForm({ name: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  const isAvailable = freelance?.toLowerCase() === "available";

  return (
    <section id="contact" className="py-24 relative" style={{ background: "var(--surface)" }}>
      <div className="section-container">
        <div className="section-header">
          <h2>
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="section-divider" />
          <p>Have a project in mind? Let&apos;s build something great together</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <div className="lg:col-span-2 space-y-5">
            {freelance && (
              <div
                className="flex items-center gap-3 p-4 rounded-xl"
                style={{ background: "var(--card)", border: "1px solid var(--border)" }}
              >
                {isAvailable ? (
                  <CheckCircle size={20} style={{ color: "var(--success)" }} />
                ) : (
                  <XCircle size={20} style={{ color: "var(--muted)" }} />
                )}
                <div>
                  <p className="text-sm font-semibold" style={{ color: isAvailable ? "var(--success)" : "var(--muted)" }}>
                    {isAvailable ? "Available for freelance" : "Currently unavailable"}
                  </p>
                  <p className="text-xs" style={{ color: "var(--muted)" }}>Freelance status</p>
                </div>
              </div>
            )}

            {[
              { icon: MapPin, label: "Location", value: location, href: null },
              { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
              { icon: MessageCircle, label: "WhatsApp", value: phone, href: `https://wa.me/${waNumber}` },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-5 rounded-xl"
                style={{ background: "var(--card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-xs)" }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--primary-light)" }}>
                  <item.icon size={20} style={{ color: "var(--primary)" }} />
                </div>
                <div>
                  <p className="text-xs font-medium mb-0.5" style={{ color: "var(--muted)" }}>{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:underline" style={{ color: "var(--text-primary)" }}>
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="p-6 md:p-8 rounded-2xl relative"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <div className="space-y-5">
                <div className="flex items-center gap-3 mb-2">
                  <MessageCircle size={20} style={{ color: "var(--success)" }} />
                  <p className="text-sm font-medium" style={{ color: "var(--muted)" }}>
                    Messages will be sent via WhatsApp
                  </p>
                </div>

                <div className="floating-label-group">
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full px-4 pb-2 pt-6 rounded-xl text-sm outline-none transition-all focus-ring"
                    style={{ background: "var(--background)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                    placeholder=" "
                  />
                  <label>Your Name</label>
                </div>

                <div className="floating-label-group">
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="w-full px-4 pb-2 pt-6 rounded-xl text-sm outline-none transition-all resize-none focus-ring"
                    style={{ background: "var(--background)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                    placeholder=" "
                  />
                  <label>Message</label>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-medium transition-all duration-200"
                  style={{
                    background: "var(--success)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "var(--shadow-md)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                  }}
                >
                  {sent ? (
                    <><Sparkles size={16} /> Sent via WhatsApp!</>
                  ) : (
                    <><Send size={16} /> Send via WhatsApp</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
