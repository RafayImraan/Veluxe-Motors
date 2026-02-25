import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

const logos = ["Aurum Journal", "Velocity Lab", "Concierge Weekly", "Luxe Motoring", "Atelier Digest", "Drive Noir"];

export default function PressLogos() {
  return (
    <section className="relative bg-night py-12 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-6 text-xs uppercase tracking-[0.4em] text-gold">
          Press Mentions
        </motion.div>
        <motion.div variants={fadeUp} className="marquee overflow-hidden rounded-full border border-white/10 bg-black/40">
          <div className="marquee-track">
            {logos.concat(logos).map((logo, index) => (
              <span key={`${logo}-${index}`} className="marquee-item text-xs uppercase tracking-[0.4em] text-white/60">
                {logo}
              </span>
            ))}
          </div>
        </motion.div>
        <motion.div variants={fadeUp} className="mt-4">
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              const kit = `
<html>
<head><meta charset="utf-8" /><title>Aurum Press Kit</title></head>
<body style="font-family:Arial;background:#0b0f16;color:#fff;padding:40px;">
  <h1 style="color:#e6c47a;">Aurum Press Kit</h1>
  <p>Brand assets, guidelines, and media contacts.</p>
</body></html>`;
              const blob = new Blob([kit], { type: "text/html" });
              const url = URL.createObjectURL(blob);
              const anchor = document.createElement("a");
              anchor.href = url;
              anchor.download = "Aurum-Press-Kit.html";
              anchor.click();
              URL.revokeObjectURL(url);
            }}
          >
            Download Press Kit
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
