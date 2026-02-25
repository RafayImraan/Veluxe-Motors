import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

export default function BrochureFlipbook() {
  return (
    <section id="flipbook" className="relative bg-night py-24 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Digital Brochure</p>
          <h2 className="text-3xl sm:text-4xl">Interactive Flipbook</h2>
        </motion.div>
        <motion.div variants={fadeUp} className="flipbook">
          <div className="flipbook-page flipbook-front">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Aurum</p>
            <h3 className="mt-3 text-lg">Signature Collection</h3>
          </div>
          <div className="flipbook-page flipbook-back">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Performance</p>
            <p className="mt-3 text-sm">Precision-built for connoisseurs.</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
