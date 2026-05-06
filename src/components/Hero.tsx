import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRightIcon, MailIcon } from "./Icons";
import { profile } from "../data/portfolio";

const heroImage =
  "https://images.pexels.com/photos/34803969/pexels-photo-34803969.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden bg-slate-950 px-6 pt-28 text-white sm:px-8 lg:px-12">
      <div className="absolute inset-0 -z-20">
        <motion.img
          src={heroImage}
          alt="Laptop showing code in a dark developer workspace"
          className="h-full w-full object-cover opacity-60"
          loading="eager"
          decoding="async"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={reduceMotion ? undefined : { scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(34,211,238,0.26),transparent_32%),radial-gradient(circle_at_76%_18%,rgba(168,85,247,0.24),transparent_28%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/72 to-slate-950" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] opacity-35" />
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-7xl items-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 36 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl pb-14 pt-20"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200/90">{profile.role}</p>
          <h1 className="mt-7 max-w-5xl text-5xl font-semibold tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">
            {profile.name}
          </h1>
          <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-200 sm:text-2xl">
            Building fast React experiences with full-stack awareness, clean interaction design, and recruiter-ready production polish.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <motion.a
              href="#projects"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-slate-950 shadow-2xl shadow-cyan-950/40 transition hover:bg-cyan-100"
            >
              View work
              <ArrowUpRightIcon className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:border-cyan-200/60 hover:bg-white/15"
            >
              Contact
              <MailIcon className="h-4 w-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}