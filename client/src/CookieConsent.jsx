import { useEffect, useState } from "react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("aurum_cookie");
    if (!stored) setVisible(true);
  }, []);

  const handle = (value) => {
    localStorage.setItem("aurum_cookie", value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[80] w-full max-w-md rounded-3xl border border-white/10 bg-black/80 p-6 text-sm text-white/70 backdrop-blur">
      <p className="text-xs uppercase tracking-[0.3em] text-gold">Cookies</p>
      <p className="mt-2">We use essential cookies and optional analytics to personalize your experience.</p>
      <div className="mt-4 flex gap-3">
        <button type="button" className="btn-outline" onClick={() => handle("declined")}>
          Decline
        </button>
        <button type="button" className="btn-gold" onClick={() => handle("accepted")}>
          Accept
        </button>
      </div>
    </div>
  );
}
