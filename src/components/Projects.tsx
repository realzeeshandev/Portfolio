import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState, type CSSProperties, type MouseEvent } from "react";
import { filters, projects, type Project, type ProjectFilter } from "../data/portfolio";
import { cn } from "../utils/cn";
import { ArrowUpRightIcon } from "./Icons";
import SectionHeader from "./SectionHeader";

function getDomain(url: string) {
  return new URL(url).hostname.replace("www.", "");
}

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className={cn("relative h-44 overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br", project.accent)}>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:28px_28px] opacity-30" />
      <div className="absolute inset-x-5 top-5 rounded-2xl border border-white/15 bg-slate-950/70 p-3 backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
          <span className="ml-3 truncate text-[11px] text-slate-400">{getDomain(project.url)}</span>
        </div>
        <div className="mt-5 space-y-3">
          <div className="h-3 w-3/4 rounded-full bg-white/30" />
          <div className="h-3 w-1/2 rounded-full bg-white/15" />
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="h-12 rounded-xl bg-white/10" />
            <div className="h-12 rounded-xl bg-white/15" />
            <div className="h-12 rounded-xl bg-white/10" />
          </div>
        </div>
      </div>
      <motion.div
        initial={false}
        className="absolute inset-0 grid translate-y-4 place-items-center bg-slate-950/55 opacity-0 backdrop-blur-sm transition duration-500 group-hover:translate-y-0 group-hover:opacity-100"
      >
        <span className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white">
          Hover preview ready
        </span>
      </motion.div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0 });

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpotlight({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -8 }}
      onMouseMove={handleMouseMove}
      style={{ "--x": `${spotlight.x}px`, "--y": `${spotlight.y}px` } as CSSProperties}
      className="group relative flex min-h-[430px] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-4 shadow-2xl shadow-slate-950/30 backdrop-blur transition duration-500 hover:border-cyan-300/35 sm:p-5"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(520px circle at var(--x) var(--y), rgba(34, 211, 238, 0.16), transparent 38%)" }}
      />
      <ProjectPreview project={project} />

      <div className="relative z-10 flex flex-1 flex-col pt-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
            {project.category}
          </span>
          <span className="text-xs text-slate-500">Live</span>
        </div>
        <h3 className="text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
        <p className="mt-4 flex-1 leading-7 text-slate-400">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span key={item} className="rounded-full bg-white/[0.07] px-3 py-1 text-xs font-medium text-slate-300">
              {item}
            </span>
          ))}
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-100"
          aria-label={`Open live demo for ${project.title}`}
        >
          Live demo
          <ArrowUpRightIcon className="h-4 w-4" />
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projects;
    }

    return projects.filter((project) => project.filter === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="scroll-mt-24 bg-[radial-gradient(circle_at_50%_0%,rgba(14,165,233,0.16),transparent_34%),#020617] px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Selected work"
            title="Live projects with real links and clear project context."
            description="Filter the work by React, JavaScript, or UI practice. Each project has an auto-generated description based on its project type and a direct live demo link."
          />

          <div className="flex flex-wrap gap-3 lg:justify-end">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={cn(
                  "rounded-full border px-5 py-2.5 text-sm font-semibold transition",
                  activeFilter === filter
                    ? "border-cyan-300/60 bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-500/20"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white",
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.url} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}