import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import useCinematic from "./useCinematic";

function useClickSound(enabled) {
  const audioCtxRef = useRef(null);

  return () => {
    if (!enabled) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = 840;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.16);
  };
}

export default function AmbientAudio() {
  const [enabled, setEnabled] = useState(false);
  const [uiSound, setUiSound] = useState(false);
  const [profile, setProfile] = useState("Atelier");
  const [mounted, setMounted] = useState(false);
  const audioCtxRef = useRef(null);
  const nodesRef = useRef(null);
  const cinematic = useCinematic();
  const clickSound = useClickSound(uiSound);

  const stored = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("aurum_audio") || "{}");
    } catch {
      return {};
    }
  }, []);

  useEffect(() => {
    if (stored.enabled !== undefined) setEnabled(stored.enabled);
    if (stored.uiSound !== undefined) setUiSound(stored.uiSound);
  }, [stored]);

  useEffect(() => {
    localStorage.setItem("aurum_audio", JSON.stringify({ enabled, uiSound }));
  }, [enabled, uiSound]);

  useEffect(() => {
    const storedProfile = localStorage.getItem("aurum_audio_profile");
    if (storedProfile) setProfile(storedProfile);
  }, []);

  useEffect(() => {
    localStorage.setItem("aurum_audio_profile", profile);
  }, [profile]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!enabled || !cinematic) {
      if (nodesRef.current) {
        const { ctx, master, sources } = nodesRef.current;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
        setTimeout(() => {
          sources.forEach((node) => node.stop?.());
          nodesRef.current = null;
        }, 600);
      }
      return;
    }

    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.connect(ctx.destination);

    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseData.length; i += 1) {
      noiseData[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "lowpass";

    const base = profile === "Track" ? 120 : profile === "City" ? 220 : 180;
    noiseFilter.frequency.setValueAtTime(base * 4, ctx.currentTime);
    noiseFilter.Q.setValueAtTime(0.7, ctx.currentTime);

    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(base, ctx.currentTime);

    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(base * 1.5, ctx.currentTime);

    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = profile === "Track" ? 0.25 : 0.18;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = profile === "City" ? 35 : 24;

    lfo.connect(lfoGain);
    lfoGain.connect(noiseFilter.frequency);

    noise.connect(noiseFilter);
    noiseFilter.connect(master);
    osc1.connect(master);
    osc2.connect(master);

    noise.start();
    osc1.start();
    osc2.start();
    lfo.start();

    master.gain.setTargetAtTime(0.08, ctx.currentTime, 0.4);

    nodesRef.current = {
      ctx,
      master,
      sources: [noise, osc1, osc2, lfo],
    };
  }, [enabled, cinematic, profile]);

  useEffect(() => {
    if (!cinematic) {
      setEnabled(false);
      setUiSound(false);
    }
  }, [cinematic]);

  useEffect(() => {
    const handler = () => clickSound();
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, [clickSound]);

  if (!mounted) return null;

  const cycleProfile = () => {
    const order = ["City", "Track", "Atelier"];
    const next = order[(order.indexOf(profile) + 1) % order.length];
    setProfile(next);
  };

  const ringClass = "rounded-full border border-white/15 bg-black/40 p-3 transition hover:border-gold";
  const iconClass = "h-4 w-4 text-white/70";
  const activeRing = "border-gold/60 shadow-[0_0_18px_rgba(230,196,122,0.35)]";

  return createPortal(
    <div
      className={`fixed bottom-6 left-6 z-[140] flex flex-col gap-3 text-xs uppercase tracking-[0.3em] text-white/70 pointer-events-auto ${
        cinematic ? "" : "opacity-40 pointer-events-none"
      }`}
    >
      <div className="glass-panel flex items-center gap-3 rounded-full border border-white/10 px-3 py-2">
        <button
          type="button"
          className={`${ringClass} ${enabled ? activeRing : ""}`}
          onClick={() => setEnabled((prev) => !prev)}
          aria-label="Toggle ambient soundscape"
          title="Ambient Soundscape"
        >
          <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M3 12c3-4 6-4 9 0s6 4 9 0" />
            <path d="M3 8c3-4 6-4 9 0s6 4 9 0" />
          </svg>
        </button>
        <button
          type="button"
          className={`${ringClass} ${profile === "Atelier" ? activeRing : ""}`}
          onClick={cycleProfile}
          aria-label="Cycle sound profile"
          title={`Profile: ${profile}`}
        >
          <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 18h16M6 18V8l6-4 6 4v10" />
            <path d="M9 18v-5h6v5" />
          </svg>
        </button>
        <button
          type="button"
          className={`${ringClass} ${uiSound ? activeRing : ""}`}
          onClick={() => setUiSound((prev) => !prev)}
          aria-label="Toggle UI sound cues"
          title="UI Sound Cues"
        >
          <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
            <path d="M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
          </svg>
        </button>
      </div>
    </div>,
    document.body
  );
}
