import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, Environment, Html, OrbitControls, useGLTF } from "@react-three/drei";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "./motion";

export default function Viewer360() {
  const [speed, setSpeed] = useState(0.6);
  const [autoSpin, setAutoSpin] = useState(true);
  const [heroInView, setHeroInView] = useState(false);
  const controlsRef = useRef(null);
  const modelUrl = useMemo(
    () => encodeURI("/images/1999 Nissan Skyline GT-R (R34) R3.glb"),
    []
  );

  useEffect(() => {
    const handleHero = (event) => {
      const inView = Boolean(event.detail);
      setHeroInView(inView);
      if (inView) setAutoSpin(false);
    };
    window.addEventListener("aurum:hero", handleHero);
    return () => window.removeEventListener("aurum:hero", handleHero);
  }, []);

  const effectiveAutoSpin = autoSpin && !heroInView;

  return (
    <section id="viewer360" className="relative bg-night py-24 section-curtain">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto max-w-6xl px-6"
      >
        <motion.div variants={fadeUp} className="mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">360 Viewer</p>
          <h2 className="text-3xl sm:text-4xl">Interactive 360 Model Viewer</h2>
          <p className="mt-3 text-sm text-white/70">
            Rotate the real 3D model with drag or touch. Adjust speed for cinematic spin.
          </p>
        </motion.div>
        <motion.div variants={fadeUp} className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40">
            <Canvas
              className="h-80 w-full"
              camera={{ position: [0, 1.2, 3.6], fov: 40 }}
              shadows
              dpr={heroInView ? 1 : [1, 2]}
              gl={{ antialias: true, powerPreference: "low-power" }}
            >
              <color attach="background" args={["#0b0f16"]} />
              <ambientLight intensity={0.45} />
              <directionalLight position={[4, 6, 3]} intensity={1.2} castShadow />
              <directionalLight position={[-4, 2, -3]} intensity={0.6} />
              <Suspense fallback={<Html center className="text-xs uppercase tracking-[0.3em] text-gold">Loading Model</Html>}>
                <Center>
                  <Model url={modelUrl} />
                </Center>
                <Environment preset="city" />
              </Suspense>
              <OrbitControls
                ref={controlsRef}
                enablePan={false}
                enableRotate={!heroInView}
                enableDamping
                dampingFactor={0.08}
                minDistance={2.4}
                maxDistance={5}
                minPolarAngle={Math.PI / 3.2}
                maxPolarAngle={Math.PI / 2.2}
                autoRotate={effectiveAutoSpin}
                autoRotateSpeed={speed}
              />
            </Canvas>
            <div className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.3em] text-white/70">
              Real-time 3D
            </div>
            <div className="absolute bottom-6 right-6 text-[10px] uppercase tracking-[0.3em] text-white/60">
              {heroInView ? "Paused for Hero" : autoSpin ? "Auto Spin" : "Manual"}
            </div>
          </div>
          <div className="glass-panel rounded-3xl border border-white/10 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Rotation</p>
            <div className="mt-6 grid gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Rotation Speed</p>
                <input
                  type="range"
                  min="0"
                  max="2.2"
                  step="0.1"
                  value={speed}
                  onChange={(event) => setSpeed(Number(event.target.value))}
                  className="mt-3 w-full"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setAutoSpin((prev) => !prev)}
                >
                  {autoSpin ? "Pause Auto Spin" : "Enable Auto Spin"}
                </button>
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => {
                    controlsRef.current?.reset?.();
                    setAutoSpin(true);
                  }}
                >
                  Reset View
                </button>
              </div>
            </div>
            <p className="mt-4 text-sm text-white/70">
              Drag to rotate, scroll to zoom. For best results, use a dedicated GLB model.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Model({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1.05} position={[0, -0.2, 0]} />;
}

useGLTF.preload(encodeURI("/images/1999 Nissan Skyline GT-R (R34) R3.glb"));
