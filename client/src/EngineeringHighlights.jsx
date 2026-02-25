import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

const highlights = [
  {
    title: "Adaptive Aero Control",
    detail: "Active surfaces respond in milliseconds.",
    video: "/videos/video1.mp4",
  },
  {
    title: "Neural Torque Vector",
    detail: "Predictive grip for every surface.",
    video: "/videos/video2.mp4",
  },
];

export default function EngineeringHighlights({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;

  return (
    <section id="engineering" className="relative bg-black py-24 section-curtain">
      <div className="absolute inset-0 light-streaks opacity-60" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-12 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Engineering</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "Engineering Highlights, Micro-Precision"}</h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">
            {body || "Short cinematic loops reveal the intelligence behind every component."}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="grid gap-8 md:grid-cols-2">
          {highlights.map((item) => (
            <div key={item.title} className="glass-panel overflow-hidden rounded-3xl border border-white/10">
              <video
                className="h-64 w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                poster="/images/hero-poster.svg"
              >
                <source src={item.video} type="video/mp4" />
              </video>
              <div className="px-6 py-6">
                <h3 className="text-lg text-gold">{item.title}</h3>
                <p className="mt-2 text-sm text-white/70">{item.detail}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
