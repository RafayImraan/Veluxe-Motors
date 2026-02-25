import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

const techItems = [
  {
    title: "Neural Drive Suite",
    description:
      "AI-assisted handling adapts in real time, reading terrain and refining torque delivery for effortless control.",
  },
  {
    title: "Holographic Cockpit",
    description:
      "Layered projection displays essential data with cinematic clarity, minimizing distraction and elevating presence.",
  },
  {
    title: "Immersive Soundstage",
    description:
      "A bespoke acoustic system tuned to the cabin, with adaptive noise sculpting and concert-grade fidelity.",
  },
];

export default function Technology({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;
  return (
    <section id="technology" className="relative bg-night py-24 section-curtain">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_20%,rgba(230,196,122,0.18),transparent_45%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Technology</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "Intelligence, Elevated"}</h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">
            {body ||
              "Advanced systems merge luxury with intelligence, delivering an intuitive, immersive experience that anticipates every move."}
          </p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 md:grid-cols-3"
        >
          {techItems.map((item) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              className="glass-panel card-streak rounded-3xl border border-white/10 p-6 transition duration-500 hover:-translate-y-2"
            >
              <div className="mb-4 h-12 w-12 rounded-full border border-gold/40 bg-black/40" />
              <h3 className="text-lg text-gold">{item.title}</h3>
              <p className="mt-3 text-sm text-white/70">{item.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
