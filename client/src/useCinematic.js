import { useEffect, useState } from "react";

export default function useCinematic() {
  const [cinematic, setCinematic] = useState(
    () => localStorage.getItem("aurum_cinematic") === "true"
  );

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === "aurum_cinematic") {
        setCinematic(event.newValue === "true");
      }
    };
    const onCustom = (event) => {
      if (typeof event.detail === "boolean") setCinematic(event.detail);
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("aurum:cinematic", onCustom);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("aurum:cinematic", onCustom);
    };
  }, []);

  return cinematic;
}
