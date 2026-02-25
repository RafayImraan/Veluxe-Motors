import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Toast({ open, message, variant = "success", onClose, duration = 4200 }) {
  useEffect(() => {
    if (!open) return undefined;
    const timer = setTimeout(() => {
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [open, duration, onClose]);

  const tone =
    variant === "error"
      ? "border-red-400/40 text-red-200 shadow-[0_12px_40px_rgba(220,38,38,0.25)]"
      : "border-gold/40 text-gold shadow-[0_12px_40px_rgba(230,196,122,0.25)]";

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className={`lux-toast ${tone}`}
          role="status"
          aria-live="polite"
        >
          <div className="lux-toast-dot" />
          <div className="lux-toast-message">{message}</div>
          <button type="button" className="lux-toast-close" onClick={onClose} aria-label="Dismiss">
            Close
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
