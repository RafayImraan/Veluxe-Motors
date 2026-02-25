import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

const steps = [
  { title: "Sketch", detail: "Initial silhouette and proportion study." },
  { title: "Prototype", detail: "Aerodynamic refinement and cockpit design." },
  { title: "Atelier", detail: "Material selection and stitching." },
  { title: "Reveal", detail: "Final lighting and craftsmanship pass." },
];

export default function ConceptStoryboard({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;

  return (
    <section id="storyboard" className="relative bg-night py-24 section-curtain skew-panel">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-10 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Concept Storyboard</p>
          <h2 className="text-3xl sm:text-4xl gradient-roll">
            {headline || "From Sketch to Signature Reveal"}
          </h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">
            {body || "A cinematic progression of craft, from first pencil stroke to final reveal."}
          </p>
        </motion.div>
        <motion.div variants={fadeUp} className="grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="glass-panel rounded-2xl border border-white/10 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-gold">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-lg tracking-hover">{step.title}</h3>
              <p className="mt-2 text-sm text-white/70">{step.detail}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
