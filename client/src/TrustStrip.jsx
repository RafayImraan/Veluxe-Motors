import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

const partners = ["Forbes", "Automotive Authority", "Concierge Journal", "Velocity Lab", "Aurum Atelier"];

export default function TrustStrip({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;

  return (
    <section id="press" className="relative bg-night py-16 section-curtain">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(230,196,122,0.12),transparent_45%)]" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto flex max-w-6xl flex-col gap-8 px-6"
      >
        <motion.div variants={fadeUp} className="flex flex-col gap-3">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Press & Trust</p>
          <h2 className="text-2xl sm:text-3xl">{headline || "Recognized by the Luxury Vanguard"}</h2>
          <p className="max-w-2xl text-sm text-white/70">
            {body || "Selected by editors and connoisseurs for exceptional craftsmanship and performance."}
          </p>
        </motion.div>
        <motion.div variants={fadeUp} className="grid gap-4 text-xs uppercase tracking-[0.4em] text-white/60 sm:grid-cols-5">
          {partners.map((partner) => (
            <div key={partner} className="glass-panel rounded-full border border-white/10 px-4 py-3 text-center">
              {partner}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
