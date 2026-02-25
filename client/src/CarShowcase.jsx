import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import { useEffect, useMemo, useState } from "react";
import useAnalytics from "./useAnalytics";
import WebGLReflection from "./WebGLReflection";

export default function CarShowcase({ cars = [], availabilityMap = {}, content = [], modelGalleryMap = {} }) {
  const headline = content[0]?.title;
  const body = content[0]?.body;
  const [activeCar, setActiveCar] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [specOpen, setSpecOpen] = useState(false);
  const [color, setColor] = useState("Onyx Black");
  const [wheel, setWheel] = useState("Aero 21");
  const [ambient, setAmbient] = useState("Gold");
  const track = useAnalytics();
  const activeAvailability = useMemo(
    () => (activeCar ? availabilityMap[activeCar.name] : null),
    [activeCar, availabilityMap]
  );

  const inventoryCount = (status) => {
    if (!status) return null;
    if (status.toLowerCase().includes("limited")) return 1;
    if (status.toLowerCase().includes("available")) return 3;
    return 0;
  };

  useEffect(() => {
    const stored = localStorage.getItem("aurum_wishlist");
    if (stored) setWishlist(stored.split("|").filter(Boolean));
  }, []);

  useEffect(() => {
    localStorage.setItem("aurum_wishlist", wishlist.join("|"));
  }, [wishlist]);

  const toggleWishlist = (name) => {
    setWishlist((prev) => (prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]));
    track("wishlist_toggle", { model: name });
  };

  useEffect(() => {
    if (!activeCar) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveCar(null);
        track("model_overlay_close", { model: activeCar?.name });
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCar, track]);

  return (
    <section id="models" className="relative bg-night py-24 section-curtain">
      <div className="absolute inset-0 opacity-50">
        <WebGLReflection />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(230,196,122,0.12),transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Signature Collection</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "Flagship Models, Crafted for Distinction"}</h2>
          <p className="max-w-2xl text-sm text-white/70 sm:text-base">
            {body ||
              "Explore our curated portfolio of performance masterpieces. Each profile is sculpted for power, precision, and cinematic presence."}
          </p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {cars.map((car, index) => {
            const availability = availabilityMap[car.name];
            return (
              <motion.article
                key={car.name}
                variants={fadeUp}
                className="group card-streak card-metal card-wind tilt-card relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_rgba(0,0,0,0.5)]"
                style={{ transitionDelay: `${index * 40}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-white/70 animate-float">
                    Atelier
                  </div>
                </div>

                <div className="relative z-10 flex flex-col gap-4 px-6 py-6">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
                    <span>Signature</span>
                    <div className="flex items-center gap-2">
                      {availability ? (
                        <span className="rounded-full border border-gold/40 px-3 py-1 text-[10px] text-gold">
                          {availability.status}
                        </span>
                      ) : null}
                      {availability?.status?.toLowerCase().includes("limited") ? (
                        <span className="rounded-full border border-red-400/40 px-3 py-1 text-[10px] text-red-300">
                          Limited Series
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl text-gold">{car.name}</h3>
                    <p className="mt-2 text-sm text-white/70">{car.description}</p>
                    {availability?.eta ? (
                      <p className="mt-2 text-xs uppercase tracking-[0.25em] text-white/50">ETA: {availability.eta}</p>
                    ) : null}
                    {availability?.status ? (
                      <p className="mt-2 text-xs uppercase tracking-[0.25em] text-white/50">
                        Inventory: {inventoryCount(availability.status)}
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    className="btn-outline w-fit"
                    onClick={() => {
                      setActiveCar(car);
                      setSpecOpen(false);
                      track("model_view_details", { model: car.name });
                    }}
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    className="text-xs uppercase tracking-[0.3em] text-white/60 transition hover:text-gold"
                    onClick={() => toggleWishlist(car.name)}
                  >
                    {wishlist.includes(car.name) ? "Saved to Wishlist" : "Save to Wishlist"}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      <AnimatePresence>
        {activeCar ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 px-6 py-12 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setActiveCar(null);
              track("model_overlay_close", { model: activeCar?.name });
            }}
            aria-label="Close model details"
          >
            <motion.div
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-black/80 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="model-detail-title"
            >
              <button
                type="button"
                className="absolute right-6 top-6 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70 transition hover:border-gold hover:text-gold"
                onClick={() => {
                  setActiveCar(null);
                  track("model_overlay_close", { model: activeCar?.name });
                }}
              >
                Close
              </button>
              <div className="relative h-72">
                <img src={activeCar.image} alt={activeCar.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
              <div className="max-h-[70vh] overflow-y-auto p-8">
                <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-gold">Model Spotlight</p>
                    <h3 id="model-detail-title" className="mt-3 text-2xl text-gold">
                      {activeCar.name}
                    </h3>
                    <p className="mt-4 text-sm text-white/70">{activeCar.description}</p>
                    <div className="mt-6 grid gap-3 text-xs uppercase tracking-[0.3em] text-white/60">
                      <div className="flex items-center justify-between">
                        <span>Drive Mode</span>
                        <span className="text-gold">Aurum Track</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Interior</span>
                        <span className="text-gold">Atelier Black</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Availability</span>
                        <span className="text-gold">{activeAvailability?.status || "Concierge only"}</span>
                      </div>
                    </div>
                    <div className="mt-4 grid gap-3 text-xs uppercase tracking-[0.25em] text-white/60">
                      <div className="flex items-center justify-between">
                        <span>Color</span>
                        <span className="text-gold">{color}</span>
                      </div>
                      <div className="flex gap-2">
                        {["Onyx Black", "Auric Gold", "Midnight Blue"].map((item) => (
                          <button
                            key={item}
                            type="button"
                            className={`rounded-full border px-3 py-1 ${
                              color === item ? "border-gold text-gold" : "border-white/20 text-white/60"
                            }`}
                            onClick={() => setColor(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Wheel</span>
                        <span className="text-gold">{wheel}</span>
                      </div>
                      <div className="flex gap-2">
                        {["Aero 21", "Track 22", "Heritage 20"].map((item) => (
                          <button
                            key={item}
                            type="button"
                            className={`rounded-full border px-3 py-1 ${
                              wheel === item ? "border-gold text-gold" : "border-white/20 text-white/60"
                            }`}
                            onClick={() => setWheel(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Ambient</span>
                        <span className="text-gold">{ambient}</span>
                      </div>
                      <div className="flex gap-2">
                        {["Gold", "Ice", "Crimson"].map((item) => (
                          <button
                            key={item}
                            type="button"
                            className={`rounded-full border px-3 py-1 ${
                              ambient === item ? "border-gold text-gold" : "border-white/20 text-white/60"
                            }`}
                            onClick={() => setAmbient(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="mt-6 text-xs uppercase tracking-[0.3em] text-gold"
                      onClick={() => setSpecOpen((prev) => !prev)}
                    >
                      {specOpen ? "Hide Specifications" : "View Specifications"}
                    </button>
                    {specOpen ? (
                      <div className="mt-4 rounded-2xl border border-white/10 bg-black/40 p-4 text-xs uppercase tracking-[0.25em] text-white/60">
                        <div className="flex items-center justify-between">
                          <span>Transmission</span>
                          <span className="text-gold">9-speed dual-clutch</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span>Drive</span>
                          <span className="text-gold">AWD torque vector</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span>Brakes</span>
                          <span className="text-gold">Carbon ceramic</span>
                        </div>
                      </div>
                    ) : null}
                    <button
                      type="button"
                      className="btn-outline mt-6 w-fit"
                      onClick={() => {
                        const link = `${window.location.origin}${window.location.pathname}?model=${encodeURIComponent(
                          activeCar.name
                        )}`;
                        navigator.clipboard?.writeText(link);
                        track("config_share_link", { model: activeCar.name });
                      }}
                    >
                      Copy Build Link
                    </button>
                    <button
                      type="button"
                      className="btn-outline mt-3 w-fit"
                      onClick={() => {
                        const content = `
<html>
<head><meta charset="utf-8" /><title>${activeCar.name} Build Sheet</title></head>
<body style="font-family: Arial, sans-serif; background:#0b0f16; color:#fff; padding:32px;">
  <h1 style="color:#e6c47a;">${activeCar.name} Build Sheet</h1>
  <p>${activeCar.description}</p>
  <ul>
    <li>Drive Mode: Aurum Track</li>
    <li>Interior: Atelier Black</li>
    <li>Transmission: 9-speed dual-clutch</li>
    <li>Drive: AWD torque vector</li>
    <li>Brakes: Carbon ceramic</li>
  </ul>
</body>
</html>`;
                        const blob = new Blob([content], { type: "text/html" });
                        const url = URL.createObjectURL(blob);
                        const anchor = document.createElement("a");
                        anchor.href = url;
                        anchor.download = `${activeCar.name}-build-sheet.html`;
                        anchor.click();
                        URL.revokeObjectURL(url);
                        track("build_sheet_download", { model: activeCar.name });
                      }}
                    >
                      Download Build Sheet
                    </button>
                    {modelGalleryMap[activeCar?.name]?.length ? (
                      <div className="mt-4 grid grid-cols-3 gap-2">
                        {modelGalleryMap[activeCar.name].slice(0, 3).map((src) => (
                          <img
                            key={src}
                            src={src}
                            alt={`${activeCar.name} gallery`}
                            className="h-16 w-full rounded-lg object-cover"
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>
                  <div className="glass-panel rounded-2xl border border-white/10 p-5 text-sm text-white/70">
                    <p className="text-xs uppercase tracking-[0.3em] text-gold">Spec Highlights</p>
                    <ul className="mt-4 space-y-3">
                      <li className="flex items-center justify-between">
                        <span>0-60</span>
                        <span className="text-gold">3.1s</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>Horsepower</span>
                        <span className="text-gold">720</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>Top Speed</span>
                        <span className="text-gold">214 mph</span>
                      </li>
                    </ul>
                    <button type="button" className="btn-gold mt-6 w-full" onClick={() => setActiveCar(null)}>
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
