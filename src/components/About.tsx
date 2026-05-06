import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const strengths = [
  {
    title: "UI engineering",
    text: "I focus on clean layouts, responsive behavior, accessible structure, and the small details that make interfaces feel professional.",
  },
  {
    title: "React delivery",
    text: "I build with component thinking, practical state management, reusable patterns, and deployment-ready project structure.",
  },
  {
    title: "Growth mindset",
    text: "I keep shipping live demos, studying modern tooling, and improving the gap between design quality and production code.",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-white/10 bg-slate-950 px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <SectionHeader
            eyebrow="About me"
            title="A developer who treats UI polish and code quality as the same job."
            description="I am a frontend/full-stack developer focused on React, JavaScript, and modern web development. My work blends responsive implementation, clean component architecture, and practical product thinking."
          />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 text-lg leading-9 text-slate-300"
          >
            <p>
              I enjoy turning ideas into polished, fast, and usable web experiences. The portfolio below highlights live projects that show consistent practice across React apps, JavaScript fundamentals, and responsive UI builds.
            </p>
            <p>
              My goal is to keep growing into a developer who can own the front-end experience end to end, communicate clearly with teams, and ship interfaces that look good, load quickly, and solve real user problems.
            </p>
          </motion.div>
        </div>

        <div className="mt-18 grid gap-8 md:grid-cols-3">
          {strengths.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="border-t border-white/10 pt-7"
            >
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-400">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}