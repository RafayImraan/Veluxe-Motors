import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import { assets } from "./assets";

const palette = [
  { name: "Onyx Black", tint: "rgba(0,0,0,0.2)" },
  { name: "Auric Gold", tint: "rgba(230,196,122,0.25)" },
  { name: "Midnight Blue", tint: "rgba(42,78,120,0.25)" },
  { name: "Pearl White", tint: "rgba(255,255,255,0.2)" },
];

export default function ColorConfigurator() {
  const [selected, setSelected] = useState(palette[0]);

  return (
    <section id="color-config" className="relative bg-black py-24 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Color Studio</p>
          <h2 className="text-3xl sm:text-4xl">Interactive Color Configurator</h2>
          <p className="mt-3 text-sm text-white/70">
            Explore signature finishes and preview the tonal mood in real time.
          </p>
        </motion.div>
        <motion.div variants={fadeUp} className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40">
            <img src={assets.cars[0]} alt="Configurator preview" className="h-80 w-full object-cover" />
            <div className="absolute inset-0" style={{ backgroundColor: selected.tint }} />
            <div className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.3em] text-white/70">
              {selected.name}
            </div>
          </div>
          <div className="grid gap-4">
            {palette.map((color) => (
              <button
                key={color.name}
                type="button"
                className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-xs uppercase tracking-[0.3em] ${
                  selected.name === color.name
                    ? "border-gold text-gold"
                    : "border-white/10 text-white/60"
                }`}
                onClick={() => setSelected(color)}
              >
                {color.name}
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: color.tint }} />
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
