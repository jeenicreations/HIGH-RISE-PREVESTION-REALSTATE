"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  MapPin,
  User,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { PROJECT_1_CONTACT_CONFIG, PROJECT_1_UNIT_SUMMARY } from "@/data/project1";
import { Reveal, SectionHeading } from "@/components/shared/MotionPrimitives";

export function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredUnit, setPreferredUnit] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const cleanWhatsapp = PROJECT_1_CONTACT_CONFIG.whatsappNumber.replace(/\D/g, "");
  const hasWhatsapp = cleanWhatsapp.length >= 10;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project: "Project 1 — High Rise Presentation",
          name,
          phone,
          email,
          preferredUnit,
          message,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setResult({
          type: "error",
          text: data.error ?? "Please check your details and try again.",
        });
      } else {
        setResult({
          type: "success",
          text:
            data.message ??
            "Thank you. Your site visit request has been recorded.",
        });
        setName("");
        setPhone("");
        setEmail("");
        setPreferredUnit("");
        setMessage("");
      }
    } catch {
      setResult({
        type: "error",
        text: "Unable to submit enquiry right now. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-obsidian-950 py-20 text-travertine-50 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column — Stylish Portrait Showcase for MEKALA VAMSI */}
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="PRIVATE CONSULTATION · PDF PAGE 42"
              heading="Connect with Mekala Vamsi"
              subtitle="Site visits can be arranged on request. Reach out for floor plan walk-throughs and project updates."
              theme="dark"
            />

            <Reveal delay={0.08}>
              {/* Stylish Editorial Portrait Card */}
              <div className="relative mt-8 overflow-hidden rounded-2xl border border-bronze-400/35 bg-obsidian-900 p-2 shadow-2xl">
                <div className="relative overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROJECT_1_CONTACT_CONFIG.advisorPhoto}
                    alt={PROJECT_1_CONTACT_CONFIG.contactName}
                    className="aspect-[4/4.3] w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-bronze-400/30 bg-obsidian-950/80 p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze-300">
                          <Sparkles className="h-3 w-3" />
                          <span>Project Contact</span>
                        </p>
                        <h3 className="mt-0.5 font-serif text-2xl font-medium tracking-wide text-travertine-50">
                          {PROJECT_1_CONTACT_CONFIG.contactName}
                        </h3>
                      </div>
                      <span className="rounded-full border border-bronze-400/40 bg-bronze-400/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-bronze-300">
                        Project 01
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Editable Contact Configuration Details */}
              <div className="mt-5 space-y-3.5 rounded-2xl border border-travertine-100/12 bg-obsidian-900/75 p-5">
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-bronze-400" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-travertine-200/55">
                      Contact Name
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-travertine-50">
                      {PROJECT_1_CONTACT_CONFIG.contactName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-bronze-400" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-travertine-200/55">
                      Email (Editable Config)
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-travertine-100">
                      {PROJECT_1_CONTACT_CONFIG.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze-400" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-travertine-200/55">
                      Office Address (Editable Config)
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-travertine-100">
                      {PROJECT_1_CONTACT_CONFIG.officeAddress}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                {hasWhatsapp ? (
                  <a
                    href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                      "Hello Mekala Vamsi, I would like to request details and a site visit for High Rise Presentation (Kukatpally, near IDL Lake)."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-emerald-700 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-emerald-600"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setResult({
                        type: "error",
                        text: "WhatsApp number is currently a placeholder. Configure whatsappNumber in PROJECT_1_CONTACT_CONFIG or submit the site visit form.",
                      })
                    }
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-emerald-400/45 bg-emerald-700/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300 transition hover:bg-emerald-700/30"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Enquiry (Configure Number)</span>
                  </button>
                )}
              </div>
            </Reveal>
          </div>

          {/* Right Column — Architectural Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-bronze-400/25 bg-travertine-50 p-6 text-obsidian-950 shadow-2xl sm:p-10"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze-600">
                  Private Site Visit & Presentation Request
                </p>
                <h3 className="mt-2 font-serif text-3xl font-medium text-obsidian-950 sm:text-4xl">
                  Request a Site Visit
                </h3>
                <p className="mt-2 text-sm text-obsidian-800/75">
                  Arrange a private tour with {PROJECT_1_CONTACT_CONFIG.contactName} or request unit-specific floor plans.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-obsidian-800"
                    >
                      Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-travertine-300 bg-white px-4 py-3 text-sm text-obsidian-950 outline-none transition focus:border-bronze-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-obsidian-800"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="mt-1.5 w-full rounded-xl border border-travertine-300 bg-white px-4 py-3 text-sm text-obsidian-950 outline-none transition focus:border-bronze-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-obsidian-800"
                    >
                      Email *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-travertine-300 bg-white px-4 py-3 text-sm text-obsidian-950 outline-none transition focus:border-bronze-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-unit"
                      className="block text-xs font-semibold uppercase tracking-wider text-obsidian-800"
                    >
                      Preferred Configuration
                    </label>
                    <select
                      id="enquiry-unit"
                      value={preferredUnit}
                      onChange={(e) => setPreferredUnit(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-travertine-300 bg-white px-4 py-3 text-sm text-obsidian-950 outline-none transition focus:border-bronze-500"
                    >
                      <option value="">Select unit size (optional)</option>
                      {PROJECT_1_UNIT_SUMMARY.rows.map((r) => (
                        <option key={r.size} value={`${r.size} — ${r.type}`}>
                          {r.size} · {r.type} (Towers {r.towers})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-obsidian-800"
                  >
                    Message *
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your preferred tower, facing (East / West), or site visit schedule..."
                    className="mt-1.5 w-full rounded-xl border border-travertine-300 bg-white px-4 py-3 text-sm text-obsidian-950 outline-none transition focus:border-bronze-500"
                  />
                </div>

                {result ? (
                  <div
                    role="status"
                    className={`mt-4 flex items-start gap-2.5 rounded-xl p-3.5 text-xs font-medium ${
                      result.type === "success"
                        ? "border border-emerald-200 bg-emerald-50 text-emerald-900"
                        : "border border-amber-200 bg-amber-50 text-amber-900"
                    }`}
                  >
                    {result.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    )}
                    <span>{result.text}</span>
                  </div>
                ) : null}

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-obsidian-950 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-bronze-300 shadow-lg transition hover:bg-obsidian-800 disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>
                      {submitting ? "Submitting..." : "Request a Site Visit"}
                    </span>
                  </button>

                  <p className="text-[11px] text-obsidian-800/60">
                    Plans, areas, amenities and timelines are subject to change and final approvals.
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
