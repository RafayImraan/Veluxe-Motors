import { useEffect, useState } from "react";

export default function BuildSlotsTicker() {
  const [slots, setSlots] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlots((prev) => (prev > 1 ? prev - 1 : 1));
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-24 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-red-400/40 bg-black/70 px-5 py-2 text-[10px] uppercase tracking-[0.35em] text-red-300 shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
      Limited Build Slots Remaining: {slots}
    </div>
  );
}
