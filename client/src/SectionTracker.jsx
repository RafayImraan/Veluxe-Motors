import { useEffect, useState } from "react";

const sections = [
  { id: "color-config", label: "Color Studio" },
  { id: "viewer360", label: "360 Viewer" },
  { id: "models", label: "Models" },
  { id: "performance", label: "Performance" },
  { id: "technology", label: "Technology" },
  { id: "craftsmanship", label: "Craftsmanship" },
  { id: "materials", label: "Materials" },
  { id: "gallery", label: "Gallery" },
  { id: "engineering", label: "Engineering" },
  { id: "telemetry", label: "Telemetry" },
  { id: "configurator", label: "Configurator" },
  { id: "experience-gallery", label: "Experience" },
  { id: "immersive", label: "Immersive" },
  { id: "private-collection", label: "Collection" },
  { id: "storyboard", label: "Storyboard" },
  { id: "carousel", label: "Carousel" },
  { id: "flipbook", label: "Flipbook" },
  { id: "owners-club", label: "Owners Club" },
  { id: "roadmap", label: "Roadmap" },
  { id: "provenance", label: "Provenance" },
  { id: "sustainability", label: "Sustainability" },
  { id: "experience", label: "Experience" },
  { id: "showroom", label: "Showroom" },
  { id: "concierge", label: "Concierge" },
];

export default function SectionTracker() {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const observers = [];
    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(section.id);
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0.1 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  useEffect(() => {
    document.body.dataset.section = active;
  }, [active]);

  return (
    <>
      <div className="fixed right-8 top-1/2 z-[60] hidden -translate-y-1/2 flex-col gap-3 md:flex">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`h-2 w-2 rounded-full transition ${
              active === section.id ? "bg-gold shadow-[0_0_16px_rgba(230,196,122,0.6)]" : "bg-white/20"
            }`}
            aria-label={`Jump to ${section.label}`}
          />
        ))}
      </div>
      <div className="fixed right-8 top-10 z-[60] hidden rounded-full border border-white/10 bg-black/40 px-4 py-2 text-[10px] uppercase tracking-[0.35em] text-white/70 backdrop-blur md:block">
        {sections.find((section) => section.id === active)?.label || "Models"}
      </div>
      <div className="fixed bottom-6 right-8 z-[60] hidden items-center gap-3 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-[10px] uppercase tracking-[0.35em] text-white/70 backdrop-blur md:flex animate-float">
        <span className="h-[1px] w-6 bg-gold/60" />
        Storyline: {sections.find((section) => section.id === active)?.label || "Models"}
      </div>
    </>
  );
}
