import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import { assets } from "./assets";

export default function PrivateCollection({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;
  const cmsItems = content.slice(1).filter((item) => item.mediaUrl);
  const collection =
    cmsItems.length > 0
      ? cmsItems.map((item, index) => ({
          label: item.title || `Collection ${index + 1}`,
          image: item.mediaUrl,
        }))
      : [
          { label: "Obsidian Series", image: assets.cars[0] },
          { label: "Auric Edition", image: assets.cars[1] },
          { label: "Nightfall Line", image: assets.cars[2] },
        ];

  return (
    <section id="private-collection" className="relative bg-night py-24 section-curtain">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_10%,rgba(230,196,122,0.16),transparent_45%)]" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-12 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Private Collection</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "Limited Series, Reserved for Collectors"}</h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">
            {body || "A curated line of limited releases, crafted in collaboration with select collectors."}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="grid gap-8 md:grid-cols-3">
          {collection.map((item) => (
            <div key={item.label} className="group relative overflow-hidden rounded-3xl border border-white/10">
              <img src={item.image} alt={item.label} className="h-64 w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-sm uppercase tracking-[0.35em] text-gold">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
