import { useEffect, useState } from "react";
import useAnalytics from "./useAnalytics";
import { assets } from "./assets";
import { createEngagement } from "./api";
import Toast from "./Toast";

const navLinks = [
  { label: "MODELS", href: "#models", mega: true },
  { label: "PERFORMANCE", href: "#performance" },
  { label: "TECHNOLOGY", href: "#technology", dropdown: ["Roadmap", "Engineering", "Telemetry"] },
  { label: "EXPERIENCE", href: "#experience", dropdown: ["Concierge", "Showroom", "Owners Club"] },
];

export default function Navbar({ onLogin, onLogout, isAuthenticated, username }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cinematic, setCinematic] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("models");
  const [themeChoice, setThemeChoice] = useState(localStorage.getItem("aurum_theme_override") || "");
  const [toast, setToast] = useState({ open: false, message: "", variant: "success" });
  const track = useAnalytics();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      setNavHidden(current > last && current > 120);
      last = current;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("aurum_cinematic");
    if (stored === "true") setCinematic(true);
    const contrast = localStorage.getItem("aurum_contrast");
    if (contrast === "true") setHighContrast(true);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("cinematic-mode", cinematic);
    localStorage.setItem("aurum_cinematic", cinematic ? "true" : "false");
    window.dispatchEvent(new CustomEvent("aurum:cinematic", { detail: cinematic }));
  }, [cinematic]);

  useEffect(() => {
    const interval = setInterval(() => {
      const current = document.body.dataset.section;
      if (current) setActiveSection(current);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  const handleTheme = (value) => {
    setThemeChoice(value);
    window.dispatchEvent(new CustomEvent("aurum:theme", { detail: value }));
  };

  useEffect(() => {
    document.body.classList.toggle("aaa-contrast", highContrast);
    localStorage.setItem("aurum_contrast", highContrast ? "true" : "false");
  }, [highContrast]);

  const time = new Date().toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all ${navHidden ? "-translate-y-full" : "translate-y-0"}`}>
      <div className="lux-topbar">
        <div className="lux-topbar-inner">
          <span>{time}</span>
          <span className="lux-divider" />
          <span>Concierge +1 (555) 012-8899</span>
          <span className="lux-divider" />
          <span>Private Studio Access</span>
        </div>
      </div>
      <nav
        className="lux-nav transition-all duration-500"
        aria-label="Primary"
        style={{ backdropFilter: "none" }}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center gap-6 px-6 py-3">
          <a href="#top" className="lux-logo shrink-0" aria-label="Aurum Motors home">
            <img src="/images/logo.png" alt="Aurum Motors logo" />
          </a>

          <div className="hidden flex-1 items-center justify-center gap-6 text-[10px] font-semibold uppercase tracking-[0.32em] text-white/70 md:flex">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <div key={link.label} className="group relative">
                  <a
                    href={link.href}
                    className={`relative transition hover:text-gold ${
                      activeSection === link.href.replace("#", "") ? "text-gold" : ""
                    }`}
                    onClick={() => track("nav_click", { label: link.label })}
                  >
                    <span>{link.label}</span>
                    <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                  </a>
                  {link.dropdown ? (
                    <div className="lux-dropdown">
                      {link.dropdown.map((item) => (
                        <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="lux-dropdown-item">
                          {item}
                        </a>
                      ))}
                    </div>
                  ) : null}
                  {link.mega ? (
                    <div className="lux-mega">
                      {assets.cars.map((src, index) => (
                        <div key={src} className="lux-mega-card">
                          <img src={src} alt="Model preview" />
                          <span>{["Aurora GT", "Eclipse X", "Vortex R", "Zenith S"][index]}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <div className="hidden items-center justify-end gap-2 md:flex">
            <select
              className="rounded-full border border-white/20 bg-black/40 px-3 py-2 text-[9px] uppercase tracking-[0.28em] text-white/70"
              onChange={(event) => localStorage.setItem("aurum_lang", event.target.value)}
              defaultValue={localStorage.getItem("aurum_lang") || "EN"}
            >
              <option>EN</option>
              <option>FR</option>
              <option>DE</option>
              <option>AR</option>
            </select>
            <select
              className="rounded-full border border-white/20 bg-black/40 px-3 py-2 text-[9px] uppercase tracking-[0.28em] text-white/70"
              value={themeChoice}
              onChange={(event) => handleTheme(event.target.value)}
            >
              <option value="">Auto</option>
              <option value="day">Day</option>
              <option value="night">Night</option>
              <option value="atelier">Atelier</option>
            </select>
            <button
              type="button"
              className="rounded-full border border-white/20 px-3 py-2 text-[9px] uppercase tracking-[0.28em] text-white/70 transition hover:border-gold hover:text-gold"
              onClick={() => setHighContrast((prev) => !prev)}
            >
              {highContrast ? "High Contrast" : "Standard Contrast"}
            </button>
            <button
              type="button"
              className="rounded-full border border-white/20 px-3 py-2 text-[9px] uppercase tracking-[0.28em] text-white/70 transition hover:border-gold hover:text-gold"
              onClick={() => setCinematic((prev) => !prev)}
            >
              <span
                className={`mr-2 inline-block h-2 w-2 rounded-full ${
                  cinematic ? "bg-gold shadow-[0_0_10px_rgba(230,196,122,0.6)]" : "bg-white/20"
                }`}
              />
              {cinematic ? "Cinematic On" : "Cinematic Off"}
            </button>
            <button
              type="button"
              className="rounded-full border border-gold/50 px-3 py-2 text-[9px] uppercase tracking-[0.28em] text-gold transition hover:bg-gold hover:text-black"
              onClick={isAuthenticated ? onLogout : onLogin}
            >
              {isAuthenticated ? "Logout" : "Login"}
            </button>
            {isAuthenticated ? (
              <span className="text-[9px] uppercase tracking-[0.3em] text-white/60">
                {username || "Member"}
              </span>
            ) : null}
            <span className="rounded-full border border-red-400/40 px-3 py-1 text-[9px] uppercase tracking-[0.28em] text-red-300">
              Limited
            </span>
            <a
              href="#contact"
              className="btn-gold"
              onClick={() => {
                track("nav_cta_click", { label: "Book Test Drive" });
                createEngagement({ type: "test_drive", source: "navbar" })
                  .then(() => {
                    setToast({ open: true, message: "Test drive request received.", variant: "success" });
                  })
                  .catch(() => {
                    setToast({ open: true, message: "Unable to send test drive request.", variant: "error" });
                  });
              }}
            >
              BOOK TEST DRIVE
            </a>
            <a href="#flipbook" className="btn-outline">BROCHURE</a>
          </div>

          <button
            type="button"
            className="ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:text-gold md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="sr-only">Toggle menu</span>
            <div className="flex flex-col gap-1.5">
              <span className="h-[2px] w-6 bg-current" />
              <span className="h-[2px] w-6 bg-current" />
            </div>
          </button>
        </div>


        <div
          className={`lux-mobile overflow-hidden border-t border-white/10 bg-black/70 backdrop-blur-xl transition-all duration-300 md:hidden ${
            menuOpen ? "max-h-[80vh]" : "max-h-0"
          }`}
        >
          <video className="lux-mobile-video" autoPlay muted defaultMuted loop playsInline preload="metadata">
            <source src="/videos/background%20video.mp4" type="video/mp4" />
          </video>
          <div className="lux-mobile-inner">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition hover:text-gold text-lg tracking-[0.35em]"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-outline"
              onClick={() => {
                track("nav_cta_click", { label: "Book Test Drive" });
                createEngagement({ type: "test_drive", source: "navbar" })
                  .then(() => {
                    setToast({ open: true, message: "Test drive request received.", variant: "success" });
                  })
                  .catch(() => {
                    setToast({ open: true, message: "Unable to send test drive request.", variant: "error" });
                  });
              }}
            >
              BOOK TEST DRIVE
            </a>
            <button
              type="button"
              className="rounded-full border border-white/20 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-white/70 transition hover:border-gold hover:text-gold"
              onClick={() => setCinematic((prev) => !prev)}
            >
              <span
                className={`mr-2 inline-block h-2 w-2 rounded-full ${
                  cinematic ? "bg-gold shadow-[0_0_10px_rgba(230,196,122,0.6)]" : "bg-white/20"
                }`}
              />
              {cinematic ? "Cinematic On" : "Cinematic Off"}
            </button>
            <button
              type="button"
              className="rounded-full border border-white/20 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-white/70 transition hover:border-gold hover:text-gold"
              onClick={() => setHighContrast((prev) => !prev)}
            >
              {highContrast ? "High Contrast" : "Standard Contrast"}
            </button>
            <button
              type="button"
              className="rounded-full border border-gold/50 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-gold transition hover:bg-gold hover:text-black"
              onClick={isAuthenticated ? onLogout : onLogin}
            >
              {isAuthenticated ? "Logout" : "Login"}
            </button>
          </div>
        </div>
        <Toast
          open={toast.open}
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        />
      </nav>
    </header>
  );
}
