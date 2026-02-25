import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import { assets } from "./assets";

export default function ExperienceGallery({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;

  return (
    <section id="experience-gallery" className="relative bg-black py-24 section-curtain">
      <div className="absolute inset-0 light-streaks opacity-70" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <motion.div variants={fadeUp} className="glass-panel overflow-hidden rounded-3xl border border-white/10">
          <img
            src={content[0]?.mediaUrl || assets.experience}
            alt="Private showroom experience"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </motion.div>

        <motion.div variants={fadeUp} className="flex flex-col justify-center gap-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Private Experience</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "A Curated Journey, Designed Around You"}</h2>
          <p className="text-sm text-white/70 sm:text-base">
            {body ||
              "From the first consultation to the final reveal, your experience is built around personal selection, private previews, and concierge support."}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="btn-outline">
              Schedule Visit
            </a>
            <a href="#configurator" className="btn-gold">
              Begin Configuration
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
