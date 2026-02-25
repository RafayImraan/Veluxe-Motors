import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

const roadmap = [
  { quarter: "Q2 2026", milestone: "Neural Drive Suite v2" },
  { quarter: "Q3 2026", milestone: "Immersive Holographic Cockpit" },
  { quarter: "Q4 2026", milestone: "Autonomous Atelier Mode" },
];

export default function TechRoadmap() {
  return (
    <section id="roadmap" className="relative bg-black py-24 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Technology Roadmap</p>
          <h2 className="text-3xl sm:text-4xl">Innovation Pipeline</h2>
          <p className="mt-3 text-sm text-white/70">A preview of what we are preparing next.</p>
        </motion.div>
        <motion.div variants={fadeUp} className="grid gap-6 md:grid-cols-3">
          {roadmap.map((item) => (
            <div key={item.quarter} className="glass-panel rounded-2xl border border-white/10 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-gold">{item.quarter}</p>
              <p className="mt-3 text-sm text-white/70">{item.milestone}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
