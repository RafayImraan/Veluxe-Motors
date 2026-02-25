import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

const metrics = [
  { label: "Torque Vectoring", value: 92 },
  { label: "Adaptive Damping", value: 88 },
  { label: "Aero Efficiency", value: 84 },
  { label: "Launch Response", value: 95 },
];

export default function PerformanceLab({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;

  return (
    <section id="performance-lab" className="relative bg-black py-24 section-curtain">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(230,196,122,0.12),transparent_50%)]" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-12 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Performance Lab</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "Dynamic Systems, Precisely Tuned"}</h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">
            {body ||
              "From launch control to adaptive damping, every system is tuned to deliver composed acceleration and effortless command."}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="grid gap-6 md:grid-cols-2">
          {metrics.map((metric) => (
            <div key={metric.label} className="glass-panel rounded-2xl border border-white/10 p-5">
              <div className="flex items-center justify-between text-sm text-white/70">
                <span className="uppercase tracking-[0.3em]">{metric.label}</span>
                <span className="text-gold">{metric.value}%</span>
              </div>
              <div className="mt-4 h-2 rounded-full bg-white/10">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-gold/60 via-gold to-gold/80"
                  style={{ width: `${metric.value}%` }}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
