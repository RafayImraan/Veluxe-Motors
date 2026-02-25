import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

const sources = [
  { material: "Italian Leather", origin: "Florence Atelier" },
  { material: "Carbon Weave", origin: "Aerospace Lab" },
  { material: "Satin Steel", origin: "Swiss Foundry" },
];

export default function MaterialsProvenance() {
  return (
    <section id="provenance" className="relative bg-night py-24 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Materials Provenance</p>
          <h2 className="text-3xl sm:text-4xl">Traceable Luxury Craft</h2>
        </motion.div>
        <motion.div variants={fadeUp} className="grid gap-6 md:grid-cols-3">
          {sources.map((item) => (
            <div key={item.material} className="glass-panel rounded-2xl border border-white/10 p-5 text-sm text-white/70">
              <p className="text-xs uppercase tracking-[0.3em] text-gold">{item.material}</p>
              <p className="mt-2">{item.origin}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
