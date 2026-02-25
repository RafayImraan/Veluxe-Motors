import { useState } from "react";
import { motion } from "framer-motion";
import { createEngagement, createLead, trackEvent } from "./api";
import { fadeUp, stagger } from "./motion";
import useAnalytics from "./useAnalytics";
import Toast from "./Toast";

export default function ExperienceCTA({ content = [] }) {
  const [status, setStatus] = useState("idle");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [invitationOpen, setInvitationOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [toast, setToast] = useState({ open: false, message: "", variant: "success" });
  const headline = content[0]?.title;
  const body = content[0]?.body;
  const track = useAnalytics();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");

    const formEl = event.currentTarget;
    const formData = new FormData(formEl);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      model: formData.get("model"),
      source: "luxury-landing",
    };

    try {
      if (!payload.name || !payload.email) {
        setErrorMessage("Please provide your name and email.");
        setStatus("error");
        setToast({ open: true, message: "Please add name and email to continue.", variant: "error" });
        return;
      }

      await createLead(payload);
      setStatus("success");
      setErrorMessage("");
      setToast({ open: true, message: "Request received. Concierge incoming.", variant: "success" });
      if (formEl && typeof formEl.reset === "function") {
        formEl.reset();
      }

      createEngagement({ type: "consultation", source: "experience", payload }).catch(() => {});
      trackEvent({ eventName: "lead_submitted", metadata: payload }).catch(() => {});
    } catch (error) {
      const message = error?.message ? String(error.message) : "Submission failed.";
      setErrorMessage(message);
      setToast({ open: true, message: "Unable to submit. Please try again shortly.", variant: "error" });
      track("lead_submit_failed", { error: String(error?.message || error) });
      setStatus("error");
    }
  };

  return (
    <section id="experience" className="relative bg-black py-24 section-curtain">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black" />
      <div className="absolute inset-0 light-streaks opacity-80" />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <motion.div variants={fadeUp} className="flex flex-col justify-center gap-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Experience</p>
          <h2 className="text-3xl sm:text-4xl">{headline || "Reserve a Private Test Drive"}</h2>
          <p className="text-sm text-white/70 sm:text-base">
            {body ||
              "Step into the Aurum experience with a curated drive session, bespoke consultation, and private showroom access. Every detail is tailored to your vision."}
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              className="btn-gold"
              onClick={() => {
                track("experience_cta_click", { label: "Request Invitation" });
                setInvitationOpen(true);
              }}
            >
              Request Invitation
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                const brochure = `
<html>
<head><meta charset="utf-8" /><title>Aurum Brochure</title>
<style>body{font-family:Arial;background:#0b0f16;color:#fff;padding:40px;}h1{color:#e6c47a}</style>
</head>
<body><h1>Aurum Motors Brochure</h1><p>Luxury performance, curated for connoisseurs.</p></body></html>`;
                const blob = new Blob([brochure], { type: "text/html" });
                const url = URL.createObjectURL(blob);
                const anchor = document.createElement("a");
                anchor.href = url;
                anchor.download = "Aurum-Brochure.html";
                anchor.click();
                URL.revokeObjectURL(url);
                track("experience_cta_click", { label: "Download Brochure" });
                createEngagement({ type: "brochure_download", source: "experience" }).catch(() => {});
              }}
            >
              Download Brochure
            </button>
            <button type="button" className="btn-outline" onClick={() => setInviteOpen(true)}>
              Private Invite
            </button>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="glass-panel rounded-3xl border border-white/10 p-8" id="contact">
          <h3 className="text-lg text-gold">Schedule Consultation</h3>
          <p className="mt-2 text-sm text-white/70">
            Provide your details and our concierge team will confirm your bespoke experience.
          </p>
          <form className="mt-6 grid gap-4" onSubmit={handleSubmit} aria-live="polite">
            <label className="lux-label">
              Full Name
              <input
                type="text"
                name="name"
                className="mt-2 lux-input"
                placeholder="Jordan Sinclair"
              />
            </label>
            <label className="lux-label">
              Email Address
              <input
                type="email"
                name="email"
                className="mt-2 lux-input"
                placeholder="you@example.com"
              />
            </label>
            <label className="lux-label">
              Preferred Model
              <select
                name="model"
                className="mt-2 lux-input"
              >
                <option value="aurora">Aurora GT</option>
                <option value="eclipse">Eclipse X</option>
                <option value="vortex">Vortex R</option>
                <option value="zenith">Zenith S</option>
              </select>
            </label>
            <button type="submit" className="btn-gold w-full" disabled={status === "loading"}>
              {status === "loading" ? "Submitting..." : "Submit Request"}
            </button>
            {status === "error" ? (
              <p className="text-xs uppercase tracking-[0.3em] text-red-400" role="status">
                {errorMessage || "Unable to submit. Try again."}
              </p>
            ) : null}
          </form>
        </motion.div>
      </motion.div>

      {inviteOpen ? (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 px-6 py-12 backdrop-blur"
          onClick={() => setInviteOpen(false)}
        >
          <div
            className="glass-panel w-full max-w-xl rounded-3xl border border-white/10 p-8 text-sm text-white/70 max-h-[85vh] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Private Invite</p>
            <h3 className="mt-3 text-xl text-gold">Request Access</h3>
            <p className="mt-3">
              This collection is reserved for verified clients. Share your request and our team will respond.
            </p>
            <button
              type="button"
              className="btn-gold mt-6 w-full"
              onClick={async () => {
                try {
                  await createEngagement({ type: "private_invite", source: "experience" });
                  setToast({
                    open: true,
                    message: "Private invite request received.",
                    variant: "success",
                  });
                  setInviteOpen(false);
                } catch (error) {
                  setToast({
                    open: true,
                    message: "Unable to submit private invite. Try again.",
                    variant: "error",
                  });
                }
              }}
            >
              Submit Request
            </button>
          </div>
        </div>
      ) : null}

      {invitationOpen ? (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 px-6 py-12 backdrop-blur"
          onClick={() => setInvitationOpen(false)}
        >
          <div
            className="glass-panel w-full max-w-2xl rounded-3xl border border-white/10 p-8 text-sm text-white/70 max-h-[85vh] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Invitation Request</p>
            <h3 className="mt-3 text-2xl text-gold">Request Studio Invitation</h3>
            <p className="mt-3 text-sm text-white/70">
              Share your preferences and we will coordinate a private invitation with priority access.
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
                  city: data.get("city"),
                  model: data.get("model"),
                  timeline: data.get("timeline"),
                  notes: data.get("notes"),
                };
                if (!payload.name || !payload.email) {
                  setToast({ open: true, message: "Please add name and email.", variant: "error" });
                  setStatus("error");
                  return;
                }
                try {
                  await createEngagement({
                    type: "request_invitation",
                    source: "experience",
                    payload,
                  });
                  setToast({
                    open: true,
                    message: "Invitation request received. Concierge will respond.",
                    variant: "success",
                  });
                  setStatus("success");
                  if (formEl && typeof formEl.reset === "function") formEl.reset();
                  setInvitationOpen(false);
                } catch (error) {
                  setToast({
                    open: true,
                    message: "Unable to submit invitation request.",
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
                  City
                  <input className="mt-2 lux-input" name="city" placeholder="Los Angeles, CA" />
                </label>
                <label className="lux-label">
                  Model Interest
                  <select className="mt-2 lux-input" name="model">
                    <option value="Aurora GT">Aurora GT</option>
                    <option value="Eclipse X">Eclipse X</option>
                    <option value="Vortex R">Vortex R</option>
                    <option value="Zenith S">Zenith S</option>
                  </select>
                </label>
                <label className="lux-label">
                  Desired Timeline
                  <select className="mt-2 lux-input" name="timeline">
                    <option value="immediate">Immediate</option>
                    <option value="1-3 months">1–3 months</option>
                    <option value="3-6 months">3–6 months</option>
                    <option value="exploring">Exploring options</option>
                  </select>
                </label>
              </div>
              <label className="lux-label">
                Additional Notes
                <textarea
                  name="notes"
                  className="mt-2 min-h-[120px] lux-input"
                  placeholder="Tell us about your desired experience."
                />
              </label>
              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="btn-gold w-fit" disabled={status === "loading"}>
                  {status === "loading" ? "Submitting..." : "Submit Request"}
                </button>
                <button type="button" className="btn-outline w-fit" onClick={() => setInvitationOpen(false)}>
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
