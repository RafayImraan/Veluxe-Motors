import { useEffect, useRef, useState } from "react";

export default function CinematicCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const smooth = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    setEnabled(isFinePointer);
    if (!isFinePointer) return undefined;

    document.body.classList.add("cursor-hidden");

    const update = () => {
      smooth.current.x += (pos.current.x - smooth.current.x) * 0.18;
      smooth.current.y += (pos.current.y - smooth.current.y) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${smooth.current.x - 18}px, ${smooth.current.y - 18}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x - 3}px, ${pos.current.y - 3}px, 0)`;
      }
      raf.current = requestAnimationFrame(update);
    };

    const onMove = (event) => {
      pos.current = { x: event.clientX, y: event.clientY };
    };

    raf.current = requestAnimationFrame(update);
    window.addEventListener("mousemove", onMove);

    return () => {
      document.body.classList.remove("cursor-hidden");
      window.removeEventListener("mousemove", onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div className="lux-cursor" ref={cursorRef} />
      <div className="lux-cursor-dot" ref={dotRef} />
    </>
  );
}
