import { motion } from "framer-motion";
import { profile } from "../data/portfolio";

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] grid place-items-center bg-slate-950"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-cyan-300/30 bg-white/[0.04] text-xl font-semibold tracking-[0.25em] text-cyan-100 shadow-2xl shadow-cyan-500/20 backdrop-blur"
        >
          {profile.initials}
        </motion.div>
        <div className="mt-7 h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "110%" }}
            transition={{ duration: 0.95, ease: "easeInOut" }}
            className="h-full w-24 rounded-full bg-gradient-to-r from-cyan-300 to-violet-400"
          />
        </div>
        <p className="mt-5 text-xs uppercase tracking-[0.35em] text-slate-500">Loading portfolio</p>
      </div>
    </motion.div>
  );
}