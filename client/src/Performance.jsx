import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

const specs = [
  {
    title: "V12 Twin-Turbo",
    subtitle: "Engine Architecture",
    stat: 92,
    detail: "Hand-assembled for elite torque delivery.",
  },
  {
    title: "3.1s",
    subtitle: "0-60 Acceleration",
    stat: 88,
    detail: "Instant response with adaptive launch control.",
  },
  {
    title: "214 mph",
    subtitle: "Top Speed",
    stat: 94,
    detail: "Aero-optimized for sustained velocity.",
  },
  {
    title: "Carbon Atelier",
    subtitle: "Interior Finish",
    stat: 86,
    detail: "Precision-crafted materials with bespoke detail.",
  },
];

export default function Performance({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;
  return (
    <section id="performance" className="relative bg-black py-24 section-curtain">
      <div className="absolute inset-0 light-streaks opacity-70" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Performance</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "Power, Precision, Presence"}</h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">
            {body ||
              "Every system is designed to feel effortless and exact. Accelerate with authority, glide with poise, and command with confidence."}
          </p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 md:grid-cols-2"
        >
          {specs.map((spec) => (
            <motion.div
              key={spec.title}
              variants={fadeUp}
              className="glass-panel rounded-3xl border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl text-gold">{spec.title}</h3>
                  <p className="text-xs uppercase tracking-[0.35em] text-white/60">{spec.subtitle}</p>
                </div>
                <div className="h-12 w-12 rounded-full border border-gold/40 bg-black/40" />
              </div>
              <p className="mt-4 text-sm text-white/70">{spec.detail}</p>
              <div className="mt-6 h-2 w-full rounded-full bg-white/10">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-gold/60 via-gold to-gold/70 transition-all duration-700"
                  style={{ width: `${spec.stat}%` }}
                  role="meter"
                  aria-valuenow={spec.stat}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${spec.title} metric`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
