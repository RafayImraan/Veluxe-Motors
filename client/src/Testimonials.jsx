import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

export default function Testimonials({ content = [] }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;
  const items = content.slice(1).length
    ? content.slice(1).map((item) => ({
        name: item.title || "Client",
        role: item.mediaUrl || "Collector",
        quote: item.body || "",
      }))
    : [
        {
          name: "Isabella V.",
          role: "Collector",
          quote:
            "Aurum delivers the quiet confidence of true craftsmanship. Every touchpoint feels deliberate and rare.",
        },
        {
          name: "Marcus L.",
          role: "Performance Director",
          quote:
            "The precision is unmistakable. The experience feels curated from the first click to the final throttle.",
        },
        {
          name: "Elena C.",
          role: "Luxury Buyer",
          quote:
            "It’s not just a car, it’s a theater of performance. The digital experience matches the vehicle’s prestige.",
        },
      ];

  return (
    <section id="testimonials" className="relative bg-night py-24 section-curtain">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(230,196,122,0.15),transparent_40%)]" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-12 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "The Aurum Standard, Told by Owners"}</h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">
            {body ||
              "A few words from those who have experienced the precision and quiet power of Aurum Motors."}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="grid gap-8 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.name}
              className="glass-panel rounded-3xl border border-white/10 p-6 text-sm text-white/70"
            >
              <p className="text-lg text-gold">“{item.quote}”</p>
              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-white/60">
                {item.name} · {item.role}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
