import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

const awards = [
  "Design Excellence 2025",
  "Luxury Craft Award",
  "Performance Atelier Prize",
  "Innovation Distinction",
];

export default function AwardsStrip() {
  return (
    <section className="relative bg-black py-12 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
          {awards.map((award) => (
            <div
              key={award}
              className="rounded-full border border-gold/40 px-4 py-2 text-xs uppercase tracking-[0.3em] text-gold"
            >
              {award}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
