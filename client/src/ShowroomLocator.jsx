import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

export default function ShowroomLocator() {
  const [location, setLocation] = useState("Beverly Hills, CA");
  const [coords, setCoords] = useState(null);

  const handleLocate = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      setLocation("Nearest Concierge Studio");
    });
  };

  return (
    <section id="showroom" className="relative bg-black py-24 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <motion.div variants={fadeUp} className="flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Showroom</p>
          <h2 className="text-3xl sm:text-4xl">Find Your Nearest Studio</h2>
          <p className="text-sm text-white/70 sm:text-base">
            We operate discreet showroom experiences across elite locations. Share your location for the nearest
            concierge studio.
          </p>
          <div className="text-xs uppercase tracking-[0.3em] text-white/60">
            Current: <span className="text-gold">{location}</span>
          </div>
          {coords ? (
            <div className="text-xs uppercase tracking-[0.3em] text-white/60">
              Coordinates: {coords.lat.toFixed(2)}, {coords.lng.toFixed(2)}
            </div>
          ) : null}
          <button type="button" className="btn-outline w-fit" onClick={handleLocate}>
            Use My Location
          </button>
        </motion.div>

        <motion.div variants={fadeUp} className="glass-panel overflow-hidden rounded-3xl border border-white/10">
          <iframe
            title="Showroom map"
            className="h-80 w-full border-0"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-118.4%2C34.06%2C-118.35%2C34.08&layer=mapnik"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
