import { useEffect, useState } from "react";

export default function useMotionLite() {
  const [motionLite, setMotionLite] = useState(false);

  useEffect(() => {
    const memory = navigator.deviceMemory || 4;
    const cores = navigator.hardwareConcurrency || 4;
    setMotionLite(memory <= 3 || cores <= 4);
  }, []);

  return motionLite;
}
