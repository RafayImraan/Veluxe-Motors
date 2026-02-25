import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import useAnalytics from "./useAnalytics";
import { assets } from "./assets";
import { useState } from "react";

export default function Gallery({ content = [] }) {
  const track = useAnalytics();
  const headline = content[0]?.title;
  const body = content[0]?.body;
  const [activeImage, setActiveImage] = useState(null);
  const cmsImages = content.slice(1).map((item) => item.mediaUrl).filter(Boolean);
  const galleryImages = cmsImages.length
    ? cmsImages
    : assets.gallery;

  return (
    <section id="gallery" className="relative bg-black py-24 section-curtain">
      <div className="absolute inset-0 light-streaks opacity-60" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-12 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Gallery</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "Cinematic Moments, Captured"}</h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">
            {body ||
              "A curated look at performance design, sculpted lines, and immersive interiors. Replace with your studio imagery anytime."}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="grid gap-6 md:grid-cols-3">
          {galleryImages.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/40"
              onClick={() => {
                track("gallery_image_click", { index, src });
                setActiveImage(src);
              }}
            >
              <img
                src={src}
                alt="Luxury automotive gallery"
                className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70" />
            </div>
          ))}
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {activeImage ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 px-6 py-12 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setActiveImage(null);
            }}
            tabIndex={0}
          >
            <motion.img
              src={activeImage}
              alt="Gallery fullscreen"
              className="max-h-[80vh] w-full max-w-5xl rounded-3xl object-cover shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
