import { motion } from "framer-motion";
import { skillGroups } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import { CodeIcon, ServerIcon, ToolIcon } from "./Icons";

const groupIcons = {
  Frontend: CodeIcon,
  Backend: ServerIcon,
  Tools: ToolIcon,
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 bg-slate-950 px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Skills"
          title="Modern web stack with a strong front-end center."
          description="A practical skill set for building responsive React interfaces, connecting them to real data, and deploying them with modern tooling."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => {
            const Icon = groupIcons[group.title as keyof typeof groupIcons];

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: groupIndex * 0.08 }}
                className="border-t border-white/10 pt-8"
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{group.title}</h3>
                    <p className="mt-3 leading-7 text-slate-400">{group.description}</p>
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                        <span className="font-medium text-slate-200">{skill.name}</span>
                        <span className="text-slate-500">{skill.level}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.8 }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}