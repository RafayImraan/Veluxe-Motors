import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

export default function SustainabilityStory() {
  return (
    <section id="sustainability" className="relative bg-black py-24 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gold">Sustainability</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Crafted with Responsibility</h2>
            <p className="mt-4 text-sm text-white/70">
              Bespoke luxury can be mindful. We source responsibly, minimize waste, and optimize materials for
              longevity.
            </p>
          </div>
          <div className="glass-panel rounded-3xl border border-white/10 p-6 text-sm text-white/70">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Highlights</p>
            <ul className="mt-4 space-y-2">
              <li>Low-waste atelier processes</li>
              <li>Certified material supply chain</li>
              <li>Energy-efficient manufacturing</li>
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
