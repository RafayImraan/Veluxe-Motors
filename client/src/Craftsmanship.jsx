import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import { assets } from "./assets";

const details = [
  { title: "Atelier Leather", body: "Hand-stitched Napa hides with bespoke grain selection." },
  { title: "Carbon Weave", body: "Aerospace-grade carbon fiber, layered for depth and gloss." },
  { title: "Sculpted Illumination", body: "Ambient lighting tuned to the cabin’s tonal palette." },
];

export default function Craftsmanship({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;

  return (
    <section id="craftsmanship" className="relative bg-night py-24 section-curtain">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(230,196,122,0.16),transparent_50%)]" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.1fr]"
      >
        <motion.div variants={fadeUp} className="flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Craftsmanship</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "An Atelier of Precision and Texture"}</h2>
          <p className="text-sm text-white/70 sm:text-base">
            {body ||
              "Every surface is engineered to feel tailored, from micro-stitched leathers to sculpted metals. We obsess over tactile refinement."}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {details.map((detail) => (
              <div
                key={detail.title}
                className="glass-panel rounded-2xl border border-white/10 p-4 text-sm text-white/70"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-gold">{detail.title}</p>
                <p className="mt-2">{detail.body}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="relative">
          <div className="absolute -left-6 top-10 h-28 w-28 rounded-full border border-gold/30 bg-black/40 blur-[1px]" />
          <div className="glass-panel relative overflow-hidden rounded-3xl border border-white/10">
            <img
              src={content[0]?.mediaUrl || assets.craftsmanship}
              alt="Luxury craftsmanship interior detail"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
