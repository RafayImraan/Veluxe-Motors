import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import { createEngagement } from "./api";
import Toast from "./Toast";

export default function ConciergeBooking() {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [toast, setToast] = useState({ open: false, message: "", variant: "success" });
  const minDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  return (
    <section id="concierge" className="relative bg-night py-24 section-curtain">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(230,196,122,0.12),transparent_45%)]" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <motion.div variants={fadeUp} className="flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Concierge</p>
          <h2 className="text-3xl sm:text-4xl">Book a Private Appointment</h2>
          <p className="text-sm text-white/70 sm:text-base">
            Schedule a call or reserve a private showroom visit. Our team will tailor the experience to your
            preferences and location.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:+15550128899"
              className="btn-outline"
              onClick={() => createEngagement({ type: "schedule_call", source: "concierge" }).catch(() => {})}
            >
              Schedule a Call
            </a>
            <a
              href="https://wa.me/15550128899"
              className="btn-gold"
              target="_blank"
              rel="noreferrer"
              onClick={() => createEngagement({ type: "whatsapp", source: "concierge" }).catch(() => {})}
            >
              WhatsApp Concierge
            </a>
            <a
              href="https://signal.me/#p/+15550128899"
              className="btn-outline"
              target="_blank"
              rel="noreferrer"
              onClick={() => createEngagement({ type: "signal", source: "concierge" }).catch(() => {})}
            >
              Signal
            </a>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="glass-panel rounded-3xl border border-white/10 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Appointment</p>
          <form
            className="mt-6 grid gap-4 text-sm text-white/70"
            onSubmit={async (event) => {
              event.preventDefault();
              if (status === "loading") return;
              setStatus("loading");
              const formEl = event.currentTarget;
              const data = new FormData(formEl);
              const payload = {
                name: data.get("name"),
                email: data.get("email"),
                phone: data.get("phone"),
                location: data.get("location"),
                model: data.get("model"),
                visitType: data.get("visitType"),
                date: data.get("date"),
                time: data.get("time"),
                notes: data.get("notes"),
              };

              if (!payload.name || !payload.email || !payload.date || !payload.time) {
                setErrorMessage("Please add name, email, date, and time.");
                setStatus("error");
                setToast({ open: true, message: "Please complete the required fields.", variant: "error" });
                return;
              }

              try {
                await createEngagement({
                  type: "appointment",
                  source: "concierge",
                  payload,
                });
                setStatus("success");
                setErrorMessage("");
                setToast({ open: true, message: "Appointment reserved. Concierge will confirm shortly.", variant: "success" });
                if (formEl && typeof formEl.reset === "function") {
                  formEl.reset();
                }
              } catch (error) {
                setErrorMessage(error?.message ? String(error.message) : "Unable to submit. Try again.");
                setToast({ open: true, message: "Unable to reserve. Please try again.", variant: "error" });
                setStatus("error");
              }
            }}
          >
            <div className="grid gap-4 lg:grid-cols-2">
              <label className="lux-label">
                Full Name
                <input type="text" name="name" className="mt-2 lux-input" placeholder="Avery Morgan" />
              </label>
              <label className="lux-label">
                Email
                <input type="email" name="email" className="mt-2 lux-input" placeholder="you@domain.com" />
              </label>
              <label className="lux-label">
                Phone
                <input type="tel" name="phone" className="mt-2 lux-input" placeholder="+1 (555) 012-8899" />
              </label>
              <label className="lux-label">
                Preferred Location
                <input type="text" name="location" className="mt-2 lux-input" placeholder="Los Angeles, CA" />
              </label>
              <label className="lux-label">
                Model Interest
                <select name="model" className="mt-2 lux-input">
                  <option value="Aurora GT">Aurora GT</option>
                  <option value="Eclipse X">Eclipse X</option>
                  <option value="Vortex R">Vortex R</option>
                  <option value="Zenith S">Zenith S</option>
                </select>
              </label>
              <label className="lux-label">
                Visit Type
                <select name="visitType" className="mt-2 lux-input">
                  <option value="showroom">Showroom Visit</option>
                  <option value="test_drive">Test Drive</option>
                  <option value="virtual">Virtual Consultation</option>
                </select>
              </label>
              <label className="lux-label">
                Date
                <input type="date" name="date" className="mt-2 lux-input" min={minDate} />
              </label>
              <label className="lux-label">
                Time
                <input type="time" name="time" className="mt-2 lux-input" />
              </label>
            </div>
            <label className="lux-label">
              Additional Notes
              <textarea
                name="notes"
                className="mt-2 min-h-[120px] lux-input"
                placeholder="Tell us about your preferred experience, specs, or timing."
              />
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-gold w-fit" disabled={status === "loading"}>
                {status === "loading" ? "Reserving..." : "Reserve Private Slot"}
              </button>
              {status === "success" ? (
                <p className="text-xs uppercase tracking-[0.3em] text-gold" role="status">
                  Appointment reserved. Concierge confirmation pending.
                </p>
              ) : null}
              {status === "error" ? (
                <p className="text-xs uppercase tracking-[0.3em] text-red-400" role="status">
                  {errorMessage || "Unable to submit. Try again."}
                </p>
              ) : null}
            </div>
          </form>
        </motion.div>
      </motion.div>

      <Toast
        open={toast.open}
        message={toast.message}
        variant={toast.variant}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </section>
  );
}
