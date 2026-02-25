import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "./motion";

const features = [
  { title: "Adaptive Drive AI", detail: "Real-time torque and grip optimization." },
  { title: "Holographic Cockpit", detail: "Immersive projection interface." },
  { title: "Sonic Atelier", detail: "Studio-grade cabin acoustics." },
];

export default function FeatureCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % features.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="carousel" className="relative bg-black py-24 section-curtain">
      <div className="absolute inset-0 light-streaks opacity-60" />
      <div
        className="relative mx-auto max-w-4xl px-6"
        onWheel={(event) => {
          if (event.deltaY > 0) setIndex((prev) => (prev + 1) % features.length);
          if (event.deltaY < 0) setIndex((prev) => (prev - 1 + features.length) % features.length);
        }}
      >
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Feature Carousel</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Motion-Controlled Highlights</h2>
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.div
            key={features[index].title}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -10 }}
            className="mt-10 glass-panel rounded-3xl border border-white/10 p-8 text-sm text-white/70"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold">{features[index].title}</p>
            <p className="mt-3">{features[index].detail}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
