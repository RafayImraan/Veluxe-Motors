import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroSequence() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-xs uppercase tracking-[0.6em] text-gold">Aurum Motors</p>
            <h1 className="mt-4 text-3xl uppercase tracking-[0.4em] text-white/90">Cinematic Arrival</h1>
            <div className="mx-auto mt-6 h-[2px] w-56 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full w-1/3 bg-gold"
                initial={{ x: "-100%" }}
                animate={{ x: "300%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </div>
            <p className="mt-4 text-[10px] uppercase tracking-[0.4em] text-white/40">
              Tap to enter
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
