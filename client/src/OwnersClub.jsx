import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";
import { createEngagement } from "./api";
import Toast from "./Toast";

export default function OwnersClub() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle");
  const [toast, setToast] = useState({ open: false, message: "", variant: "success" });

  return (
    <section id="owners-club" className="relative bg-night py-24 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <motion.div variants={fadeUp} className="flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Owner's Club</p>
          <h2 className="text-3xl sm:text-4xl">A Private Circle of Collectors</h2>
          <p className="text-sm text-white/70 sm:text-base">
            Exclusive events, private track access, and bespoke concierge services reserved for Aurum owners.
          </p>
          <button type="button" className="btn-gold w-fit" onClick={() => setOpen(true)}>
            Request Membership
          </button>
        </motion.div>
        <motion.div variants={fadeUp} className="glass-panel rounded-3xl border border-white/10 p-6 text-sm text-white/70">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Privileges</p>
          <ul className="mt-4 space-y-2">
            <li>Private track experiences</li>
            <li>Atelier customization previews</li>
            <li>Invitations to brand showcases</li>
          </ul>
        </motion.div>
      </motion.div>

      {open ? (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 px-6 py-12 backdrop-blur"
          onClick={() => setOpen(false)}
        >
          <div
            className="glass-panel w-full max-w-2xl rounded-3xl border border-white/10 p-8 text-sm text-white/70 max-h-[85vh] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Owner's Circle</p>
            <h3 className="mt-3 text-2xl text-gold">Request Membership</h3>
            <p className="mt-3 text-sm text-white/70">
              Share your details and our concierge will review your invitation with priority.
            </p>
            <form
              className="mt-6 grid gap-4"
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
                  vehicle: data.get("vehicle"),
                  interest: data.get("interest"),
                  notes: data.get("notes"),
                };
                if (!payload.name || !payload.email) {
                  setToast({ open: true, message: "Please add name and email.", variant: "error" });
                  setStatus("error");
                  return;
                }
                try {
                  await createEngagement({
                    type: "membership_request",
                    source: "owners_club",
                    payload,
                  });
                  setToast({
                    open: true,
                    message: "Membership request received. Concierge will respond.",
                    variant: "success",
                  });
                  setStatus("success");
                  if (formEl && typeof formEl.reset === "function") formEl.reset();
                  setOpen(false);
                } catch (error) {
                  setToast({
                    open: true,
                    message: "Unable to submit membership request.",
                    variant: "error",
                  });
                  setStatus("error");
                }
              }}
            >
              <div className="grid gap-4 lg:grid-cols-2">
                <label className="lux-label">
                  Full Name
                  <input className="mt-2 lux-input" name="name" placeholder="Avery Morgan" />
                </label>
                <label className="lux-label">
                  Email
                  <input className="mt-2 lux-input" type="email" name="email" placeholder="you@domain.com" />
                </label>
                <label className="lux-label">
                  Phone
                  <input className="mt-2 lux-input" type="tel" name="phone" placeholder="+1 (555) 012-8899" />
                </label>
                <label className="lux-label">
                  Location
                  <input className="mt-2 lux-input" name="location" placeholder="Los Angeles, CA" />
                </label>
                <label className="lux-label">
                  Current Vehicle
                  <input className="mt-2 lux-input" name="vehicle" placeholder="Aurora GT / Other" />
                </label>
                <label className="lux-label">
                  Interest
                  <select className="mt-2 lux-input" name="interest">
                    <option value="events">Private Events</option>
                    <option value="track">Track Access</option>
                    <option value="atelier">Atelier Previews</option>
                    <option value="collector">Collector Series</option>
                  </select>
                </label>
              </div>
              <label className="lux-label">
                Additional Notes
                <textarea
                  name="notes"
                  className="mt-2 min-h-[120px] lux-input"
                  placeholder="Tell us about your collection and preferences."
                />
              </label>
              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="btn-gold w-fit" disabled={status === "loading"}>
                  {status === "loading" ? "Submitting..." : "Submit Request"}
                </button>
                <button type="button" className="btn-outline w-fit" onClick={() => setOpen(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      <Toast
        open={toast.open}
        message={toast.message}
        variant={toast.variant}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </section>
  );
}
