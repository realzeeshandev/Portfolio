import { motion, useReducedMotion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { profile } from "../data/portfolio";
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon, MailIcon } from "./Icons";
import SectionHeader from "./SectionHeader";

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

const initialForm: ContactForm = {
  name: "",
  email: "",
  message: "",
};

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");

  function updateField(field: keyof ContactForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a recruiter"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    );

    setStatus(`Opening your email app. If it does not open, email ${profile.email}.`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-slate-950 px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHeader
            eyebrow="Contact"
            title="Have a role, project, or collaboration in mind?"
            description="Send a message through the form or connect on GitHub and LinkedIn. The form opens a pre-filled email so outreach stays simple and reliable."
          />

          <div className="mt-10 flex flex-wrap gap-3">
            <motion.a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </motion.a>
            <motion.a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </motion.a>
            <motion.a
              href={`mailto:${profile.email}`}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-white"
            >
              <MailIcon className="h-4 w-4" />
              Email
            </motion.a>
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 shadow-2xl shadow-slate-950/30 backdrop-blur sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-slate-200">Name</span>
              <input
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                required
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-200">Email</span>
              <input
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                required
                type="email"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10"
                placeholder="you@company.com"
              />
            </label>
          </div>

          <label className="mt-5 block">
            <span className="text-sm font-semibold text-slate-200">Message</span>
            <textarea
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              required
              rows={6}
              className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10"
              placeholder="Tell me about the role, project, timeline, or next step."
            />
          </label>

          <motion.button
            type="submit"
            whileHover={reduceMotion ? undefined : { y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-violet-300 px-7 py-4 text-sm font-bold text-slate-950 shadow-2xl shadow-cyan-500/20 transition hover:brightness-110 sm:w-auto"
          >
            Send message
            <ArrowUpRightIcon className="h-4 w-4" />
          </motion.button>
          {status ? <p className="mt-4 text-sm text-slate-400" aria-live="polite">{status}</p> : null}
        </motion.form>
      </div>
    </section>
  );
}