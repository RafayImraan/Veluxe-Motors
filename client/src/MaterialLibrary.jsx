import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import { useState } from "react";

const materials = [
  { name: "Obsidian Leather", tone: "from-black via-zinc-900 to-zinc-800" },
  { name: "Champagne Alcantara", tone: "from-amber-200 via-amber-300 to-amber-500" },
  { name: "Carbon Weave", tone: "from-zinc-900 via-zinc-800 to-zinc-700" },
  { name: "Satin Steel", tone: "from-zinc-300 via-zinc-200 to-zinc-400" },
  { name: "Midnight Walnut", tone: "from-amber-900 via-amber-800 to-amber-700" },
];

export default function MaterialLibrary({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;
  const [toggle, setToggle] = useState(false);

  return (
    <section id="materials" className="relative bg-black py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(230,196,122,0.14),transparent_45%)]" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-12 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Material Library</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "Textures Curated for Bespoke Interiors"}</h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">
            {body || "Swipe through signature finishes and bespoke materials tailored to each build."}
          </p>
          <div className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-white/70">
            <button
              type="button"
              className={`rounded-full border px-4 py-2 ${toggle ? "border-white/20" : "border-gold text-gold"}`}
              onClick={() => setToggle(false)}
            >
              Before
            </button>
            <button
              type="button"
              className={`rounded-full border px-4 py-2 ${toggle ? "border-gold text-gold" : "border-white/20"}`}
              onClick={() => setToggle(true)}
            >
              After
            </button>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="flex gap-6 overflow-x-auto pb-4">
          {materials.map((item) => (
            <div key={item.name} className="min-w-[220px] rounded-3xl border border-white/10 bg-black/40 p-4">
              <div
                className={`h-40 rounded-2xl bg-gradient-to-br ${item.tone}`}
                style={{ filter: toggle ? "brightness(1.1) saturate(1.2)" : "brightness(0.85) saturate(0.7)" }}
              />
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-gold">{item.name}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
