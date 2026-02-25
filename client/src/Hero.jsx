import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { fadeIn, fadeUp, stagger } from "./motion";
import { assets } from "./assets";
import SparkleCanvas from "./SparkleCanvas";
import useCinematic from "./useCinematic";
import { createEngagement } from "./api";

export default function Hero({ onPrimaryClick, onSecondaryClick, content = [] }) {
  const [offset, setOffset] = useState(0);
  const [clock, setClock] = useState("");
  const [timeZone, setTimeZone] = useState("");
  const [motionLite, setMotionLite] = useState(false);
  const heroContent = useMemo(() => content[0], [content]);
  const cinematic = useCinematic();
  const allowMotion = cinematic && !motionLite;

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const next = Math.min(window.scrollY * 0.12, 90);
        setOffset(next);
        rafId = 0;
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local";
    setTimeZone(tz);
    const update = () => {
      const now = new Date();
      setClock(
        new Intl.DateTimeFormat(undefined, {
          hour: "2-digit",
          minute: "2-digit",
        }).format(now)
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const memory = navigator.deviceMemory || 8;
    const cores = navigator.hardwareConcurrency || 4;
    const lite = prefersReduced || memory < 4 || cores < 4;
    setMotionLite(lite);
    document.body.classList.toggle("motion-lite", lite);
  }, []);

  useEffect(() => {
    const section = document.getElementById("top");
    if (!section || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting && entry.intersectionRatio > 0.2;
        document.body.classList.toggle("hero-in-view", inView);
        window.dispatchEvent(new CustomEvent("aurum:hero", { detail: inView }));
      },
      { threshold: [0.2, 0.4, 0.6] }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      <video
        className={`fixed inset-0 h-full w-full object-cover hero-video ${allowMotion ? "engine-idle" : ""}`}
        autoPlay
        muted
        defaultMuted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        poster={assets.heroPoster}
        aria-label="Cinematic luxury vehicles driving through a cityscape"
      >
        <source src="/videos/background%20video.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80 speed-lines" />
      {!motionLite ? <div className="absolute inset-0 hero-grain" /> : null}
      {allowMotion && !motionLite ? <div className="absolute inset-0 light-streaks" /> : null}
      {allowMotion && !motionLite ? <div className="absolute inset-0 hero-shafts" /> : null}
      {allowMotion && !motionLite ? <SparkleCanvas /> : null}

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
        style={{ transform: `translateY(${offset}px)` }}
      >
        <div
          className="absolute -top-10 left-10 h-40 w-40 rounded-full bg-gold/10 blur-3xl"
          style={{ transform: `translateY(${offset * 0.4}px)` }}
        />
        <div
          className="absolute -bottom-10 right-10 h-48 w-48 rounded-full bg-white/5 blur-3xl"
          style={{ transform: `translateY(${offset * 0.2}px)` }}
        />
        <motion.div
          variants={fadeUp}
          className="mb-6 flex flex-wrap items-center gap-3 rounded-full border border-white/20 bg-black/40 px-6 py-2 text-xs uppercase tracking-[0.4em] text-gold backdrop-blur"
        >
          Handcrafted Performance
          <span className="h-[1px] w-6 bg-gold/40" />
          <span className="text-white/70">
            {clock} - {timeZone}
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="max-w-5xl fluid-title font-semibold uppercase tracking-[0.25em] gold-shimmer drop-shadow-[0_10px_40px_rgba(230,196,122,0.35)]"
        >
          {heroContent?.title || "Cinematic Luxury, Engineered for Velocity"}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-3xl text-base text-white/80 sm:text-lg lg:text-xl"
        >
          {heroContent?.body ||
            "Experience an immersive fusion of bespoke craftsmanship, adaptive intelligence, and elite performance. Precision-built for those who demand more than a drive."}
        </motion.p>

        <motion.div variants={fadeIn} className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a href="#models" className="btn-outline btn-pulse btn-flare" onClick={onPrimaryClick}>
            Explore Models
          </a>
          <a
            href="#contact"
            className="btn-gold btn-pulse btn-flare"
            onClick={(event) => {
              onSecondaryClick?.(event);
              createEngagement({ type: "test_drive", source: "hero" }).catch(() => {});
            }}
          >
            Book Test Drive
          </a>
        </motion.div>

        <div className="absolute bottom-10 flex flex-col items-center gap-3 text-xs uppercase tracking-[0.4em] text-white/70">
          <div className="h-10 w-[1px] bg-gradient-to-b from-gold/70 to-transparent animate-float" />
          Scroll
        </div>
      </motion.div>
    </section>
  );
}





