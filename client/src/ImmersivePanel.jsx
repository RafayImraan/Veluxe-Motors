import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import useAnalytics from "./useAnalytics";
import { assets } from "./assets";

export default function ImmersivePanel({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;
  const track = useAnalytics();

  return (
    <section id="immersive" className="relative bg-black py-24 section-curtain">
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-50"
          autoPlay
          muted
          defaultMuted
          loop
          playsInline
          preload="none"
          poster={assets.heroPoster}
        >
          <source src="/videos/background%20video.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.2fr_0.8fr]"
      >
        <motion.div variants={fadeUp} className="flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Immersive</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "A Cinematic Stage for Performance"}</h2>
          <p className="text-sm text-white/70 sm:text-base">
            {body ||
              "We blend motion, light, and material into a digital experience that mirrors the precision of the vehicles themselves."}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#gallery" className="btn-outline" onClick={() => track("immersive_cta_click", { label: "View Gallery" })}>
              View Gallery
            </a>
            <a href="#experience" className="btn-gold" onClick={() => track("immersive_cta_click", { label: "Reserve Experience" })}>
              Reserve Experience
            </a>
          </div>
        </motion.div>
        <motion.div variants={fadeUp} className="glass-panel rounded-3xl border border-white/10 p-6 text-sm text-white/70">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Cinematic Notes</p>
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <span>Lighting Profile</span>
              <span className="text-gold">Midnight Gold</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Audio Stage</span>
              <span className="text-gold">Studio 12</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Motion Layer</span>
              <span className="text-gold">Cinematic Drift</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
