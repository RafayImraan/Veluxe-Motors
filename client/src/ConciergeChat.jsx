import { useState } from "react";
import { createEngagement } from "./api";
import Toast from "./Toast";

export default function ConciergeChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [toast, setToast] = useState({ open: false, message: "", variant: "success" });

  return (
    <div className="fixed bottom-6 right-6 z-[70]">
      <button
        type="button"
        className="btn-gold rounded-full px-5 py-3 text-xs uppercase tracking-[0.3em]"
        onClick={() => setOpen(true)}
      >
        Concierge
      </button>
      {open ? (
        <div
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur"
          onClick={() => setOpen(false)}
        >
          <div
            className="fixed right-0 top-0 h-full w-full max-w-sm overflow-y-auto border-l border-white/10 bg-black/90 p-6 text-sm text-white/70"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Concierge Panel</p>
            <h3 className="mt-3 text-lg text-gold">Private Assistance</h3>
            <p className="mt-3">A concierge will join shortly. Share your request for immediate support.</p>
            <textarea
              className="mt-4 w-full rounded-2xl border border-white/10 bg-black/40 p-3 text-sm text-white focus:border-gold focus:outline-none"
              placeholder="Describe your request..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
            <button
              type="button"
              className="btn-gold mt-4 w-full"
              disabled={status === "loading"}
              onClick={async () => {
                if (!message.trim()) {
                  setToast({
                    open: true,
                    message: "Please describe your request.",
                    variant: "error",
                  });
                  return;
                }
                try {
                  setStatus("loading");
                  await createEngagement({
                    type: "private_assistance",
                    source: "concierge_panel",
                    payload: { message: message.trim() },
                  });
                  setToast({
                    open: true,
                    message: "Request received. Concierge responding.",
                    variant: "success",
                  });
                  setMessage("");
                  setStatus("idle");
                } catch (error) {
                  setStatus("idle");
                  setToast({
                    open: true,
                    message: "Unable to submit request. Try again.",
                    variant: "error",
                  });
                }
              }}
            >
              Send Request
            </button>
            <button type="button" className="btn-outline mt-3 w-full" onClick={() => setOpen(false)}>
              Close Panel
            </button>
          </div>
        </div>
      ) : null}
      <Toast
        open={toast.open}
        message={toast.message}
        variant={toast.variant}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
