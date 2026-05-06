import { motion } from "framer-motion";
import { journey } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-24 border-y border-white/10 bg-slate-950 px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Experience"
          title="A learning journey shaped by shipping, repetition, and polish."
          description="The strongest signal in this portfolio is momentum: consistent practice, real deployments, and a clear path toward deeper full-stack work."
        />

        <div className="mt-16 space-y-0 border-l border-white/10 pl-6 md:pl-10">
          {journey.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.58, delay: index * 0.08 }}
              className="relative pb-12 last:pb-0"
            >
              <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border border-cyan-200 bg-slate-950 shadow-[0_0_0_7px_rgba(34,211,238,0.08)] md:-left-[47px]" />
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">{item.year}</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 max-w-3xl leading-8 text-slate-400">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}