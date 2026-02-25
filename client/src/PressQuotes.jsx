import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import useAnalytics from "./useAnalytics";

const quotes = [
  {
    source: "Velocity Review",
    quote: "Aurum delivers the quiet confidence of a true performance atelier.",
  },
  {
    source: "Luxe Motoring",
    quote: "An experience that feels as bespoke as the vehicles themselves.",
  },
  {
    source: "Concierge Weekly",
    quote: "A cinematic digital presence that mirrors the brand's craftsmanship.",
  },
];

export default function PressQuotes({ content = [] }) {
  const [index, setIndex] = useState(0);
  const headline = content[0]?.title;
  const body = content[0]?.body;
  const track = useAnalytics();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="press-quotes" className="relative bg-black py-24 section-curtain">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(230,196,122,0.14),transparent_45%)]" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_1fr]"
      >
        <motion.div variants={fadeUp} className="flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Press</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "Editorial Voices, Curated"}</h2>
          <p className="text-sm text-white/70 sm:text-base">
            {body || "Trusted publications highlight the craft, the performance, and the experience."}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="glass-panel rounded-3xl border border-white/10 p-8" aria-live="polite">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">{quotes[index].source}</p>
          <p className="mt-4 text-lg text-white/80">"{quotes[index].quote}"</p>
          <div className="mt-6 flex gap-2">
            {quotes.map((_, dot) => (
              <button
                type="button"
                key={dot}
                onClick={() => {
                  setIndex(dot);
                  track("press_quote_select", { index: dot, source: quotes[dot].source });
                }}
                aria-label={`Select quote from ${quotes[dot].source}`}
                className={`h-2 w-2 rounded-full ${dot === index ? "bg-gold" : "bg-white/20"}`}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
