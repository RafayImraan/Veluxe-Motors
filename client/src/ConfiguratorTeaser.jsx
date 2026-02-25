import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import useAnalytics from "./useAnalytics";

const options = [
  "Signature paint palettes",
  "Bespoke interior stitching",
  "Performance aero kit",
  "Immersive sound tuning",
];

export default function ConfiguratorTeaser({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;
  const track = useAnalytics();

  return (
    <section id="configurator" className="relative bg-black py-24 section-curtain">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black/80 to-black" />
      <div className="absolute inset-0 light-streaks opacity-70" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <motion.div variants={fadeUp} className="flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Configurator</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "Compose Your Signature Specification"}</h2>
          <p className="text-sm text-white/70 sm:text-base">
            {body ||
              "Begin with a curated palette of materials, performance upgrades, and atelier detailing. A concierge will refine every element with you."}
          </p>
          <div className="grid gap-3 text-sm text-white/70">
            {options.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-gold/70" />
                {item}
              </div>
            ))}
          </div>
          <a
            href="#contact"
            className="btn-gold w-fit"
            onClick={() => track("configurator_request", { label: "Request Configurator" })}
          >
            Request Configurator
          </a>
        </motion.div>

        <motion.div variants={fadeUp} className="glass-panel rounded-3xl border border-white/10 p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Preview</p>
          <div className="mt-6 space-y-4 text-sm text-white/70">
            <div className="flex items-center justify-between">
              <span>Exterior</span>
              <span className="text-gold">Solar Noir</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div className="h-2 w-3/5 rounded-full bg-gradient-to-r from-gold/60 via-gold to-gold/70" />
            </div>
            <div className="flex items-center justify-between">
              <span>Interior</span>
              <span className="text-gold">Alabaster Atelier</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-gold/60 via-gold to-gold/70" />
            </div>
            <div className="flex items-center justify-between">
              <span>Performance</span>
              <span className="text-gold">Track Pack</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-gold/60 via-gold to-gold/70" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
