import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import { useEffect, useState } from "react";

const points = [20, 40, 35, 60, 55, 80, 65, 90];

export default function TelemetryGraph() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 2;
      setValue(Math.min(100, current));
      if (current >= 100) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="telemetry" className="relative bg-black py-24 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Telemetry</p>
          <h2 className="text-3xl sm:text-4xl">Performance Telemetry</h2>
          <p className="mt-3 text-sm text-white/70">Live data simulation of performance curves.</p>
        </motion.div>
        <motion.div variants={fadeUp} className="glass-panel rounded-3xl border border-white/10 p-6">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
            <span>Adaptive Performance</span>
            <span className="text-gold">{value}%</span>
          </div>
          <svg viewBox="0 0 300 120" className="mt-6 h-40 w-full">
            <polyline
              fill="none"
              stroke="rgba(230,196,122,0.8)"
              strokeWidth="3"
              points={points.map((p, i) => `${i * 40},${120 - p}`).join(" ")}
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
