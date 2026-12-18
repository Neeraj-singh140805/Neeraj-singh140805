"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  BarChart3,
  Globe,
  Code,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { useMotionConfig } from "@/hooks/useMotionConfig";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";

const ContactNetworkCanvas = dynamic(
  () =>
    import("@/components/three/ContactNetworkCanvas").then(
      (mod) => mod.ContactNetworkCanvas
    ),
  { ssr: false }
);

interface FormState {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const { isMobile, reducedMotion, webglSupported } = useMotionConfig();
  const [form, setForm] = useState<FormState>({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [statusMsg, setStatusMsg] = useState("");

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.from_name.trim() || form.from_name.trim().length < 2) {
      next.from_name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.from_email.trim())) {
      next.from_email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = "Please provide a brief subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    setStatusMsg("");

    try {
      await emailjs.send(
        SITE_CONFIG.emailjs.serviceId,
        SITE_CONFIG.emailjs.templateId,
        {
          from_name: form.from_name.trim(),
          from_email: form.from_email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
        { publicKey: SITE_CONFIG.emailjs.publicKey }
      );
      setStatus("success");
      setStatusMsg(
        "Message delivered successfully! I will respond as soon as possible."
      );
      setForm({ from_name: "", from_email: "", subject: "", message: "" });
      setErrors({});
    } catch {
      setStatus("error");
      setStatusMsg(
        `Could not send via automated relay right now. You can reach me directly at ${SITE_CONFIG.email}.`
      );
    }
  };

  const contactNodes = [
    {
      label: "Email",
      value: SITE_CONFIG.email,
      href: `mailto:${SITE_CONFIG.email}`,
      icon: <Mail className="h-4 w-4 text-sky-300" />,
      external: false,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/neeraj-singh-496205315",
      href: SITE_CONFIG.linkedin,
      icon: <Linkedin className="h-4 w-4 text-cyan-300" />,
      external: true,
    },
    {
      label: "GitHub",
      value: "github.com/Neeraj-singh140805",
      href: SITE_CONFIG.github,
      icon: <Github className="h-4 w-4 text-teal-300" />,
      external: true,
    },
    {
      label: "Tableau Public",
      value: "public.tableau.com/app/profile/neeraj.singh1868",
      href: SITE_CONFIG.tableau,
      icon: <BarChart3 className="h-4 w-4 text-sky-300" />,
      external: true,
    },
    {
      label: "Portfolio",
      value: "neeraj-singh140805.vercel.app",
      href: SITE_CONFIG.portfolioUrl,
      icon: <Globe className="h-4 w-4 text-cyan-300" />,
      external: true,
    },
    {
      label: "LeetCode",
      value: "leetcode.com/u/NeerajSingh1",
      href: SITE_CONFIG.leetcode,
      icon: <Code className="h-4 w-4 text-teal-300" />,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Interactive 3D Network Connecting Glowing Nodes */}
      {webglSupported ? (
        <div className="pointer-events-none absolute inset-0 z-0 opacity-60">
          <ContactNetworkCanvas
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        </div>
      ) : null}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="CONNECT WITH ME"
          title="Let's Turn Ideas Into Insights."
          description="Open to data analytics opportunities, collaborative research, and intelligent data-driven projects."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Verified Network Nodes */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:col-span-5"
          >
            {contactNodes.map((node) => (
              <a
                key={node.label}
                href={node.href}
                target={node.external ? "_blank" : undefined}
                rel={node.external ? "noopener noreferrer" : undefined}
                className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10">
                  {node.icon}
                </span>
                <div className="min-w-0">
                  <div className="font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    {node.label}
                  </div>
                  <div className="truncate text-sm font-medium text-white">
                    {node.value}
                  </div>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Right: Validated EmailJS Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                Send a Direct Message
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Messages route directly to {SITE_CONFIG.email}
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="from_name"
                      className="mb-1.5 block font-[family-name:var(--font-mono)] text-xs tracking-wider text-slate-300 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="from_name"
                      name="from_name"
                      type="text"
                      value={form.from_name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, from_name: e.target.value }))
                      }
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-sky-400/20 bg-[#04091a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                    />
                    {errors.from_name ? (
                      <p className="mt-1 text-xs text-rose-400">
                        {errors.from_name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="from_email"
                      className="mb-1.5 block font-[family-name:var(--font-mono)] text-xs tracking-wider text-slate-300 uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="from_email"
                      name="from_email"
                      type="email"
                      value={form.from_email}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          from_email: e.target.value,
                        }))
                      }
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-sky-400/20 bg-[#04091a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                    />
                    {errors.from_email ? (
                      <p className="mt-1 text-xs text-rose-400">
                        {errors.from_email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block font-[family-name:var(--font-mono)] text-xs tracking-wider text-slate-300 uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="Data Analytics Role / Project Collaboration"
                    className="w-full rounded-xl border border-sky-400/20 bg-[#04091a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.subject ? (
                    <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block font-[family-name:var(--font-mono)] text-xs tracking-wider text-slate-300 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Tell me about the dataset, role, or problem you want to solve..."
                    className="w-full resize-y rounded-xl border border-sky-400/20 bg-[#04091a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.message ? (
                    <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <MagneticButton
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-400 px-7 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(56,189,248,0.35)] transition-all hover:brightness-110 disabled:opacity-60"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Transmitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </MagneticButton>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-xs font-medium text-slate-400 underline-offset-4 hover:text-cyan-300 hover:underline"
                  >
                    Or open default email client
                  </a>
                </div>

                {status === "success" ? (
                  <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    {statusMsg}
                  </div>
                ) : null}

                {status === "error" ? (
                  <div className="flex items-center gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-sm text-rose-200">
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                    {statusMsg}
                  </div>
                ) : null}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
