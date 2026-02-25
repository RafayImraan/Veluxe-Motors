import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

const videos = [
  { name: "Isabella V.", role: "Collector", src: "/videos/video3.mp4" },
  { name: "Marcus L.", role: "Performance Director", src: "/videos/video%204.mp4" },
];

export default function VideoTestimonials() {
  return (
    <section id="video-testimonials" className="relative bg-night py-24 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Client Stories</p>
          <h2 className="text-3xl sm:text-4xl">Video Testimonials</h2>
        </motion.div>
        <motion.div variants={fadeUp} className="grid gap-8 md:grid-cols-2">
          {videos.map((video) => (
            <div key={video.name} className="glass-panel overflow-hidden rounded-3xl border border-white/10">
              <video className="h-64 w-full object-cover" autoPlay muted loop playsInline preload="none">
                <source src={video.src} type="video/mp4" />
              </video>
              <div className="px-6 py-5 text-sm text-white/70">
                <p className="text-gold">{video.name}</p>
                <p>{video.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
