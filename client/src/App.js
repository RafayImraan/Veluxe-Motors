import { Suspense, useEffect, useMemo, useState, lazy } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import CarShowcase from "./CarShowcase";
import Performance from "./Performance";
import Technology from "./Technology";
import Craftsmanship from "./Craftsmanship";
import Testimonials from "./Testimonials";
import ConfiguratorTeaser from "./ConfiguratorTeaser";
import PerformanceLab from "./PerformanceLab";
import TrustStrip from "./TrustStrip";
import AwardsStrip from "./AwardsStrip";
import ConceptStoryboard from "./ConceptStoryboard";
import TelemetryGraph from "./TelemetryGraph";
import VideoTestimonials from "./VideoTestimonials";
import ExperienceCTA from "./ExperienceCTA";
import Footer from "./Footer";
import { fetchAvailability, fetchContent, trackEvent } from "./api";
import ScrollProgress from "./ScrollProgress";
import CinematicCursor from "./CinematicCursor";
import { assets } from "./assets";
import AdminPanel from "./AdminPanel";
import AmbientAudio from "./AmbientAudio";
import SectionTracker from "./SectionTracker";
import CookieConsent from "./CookieConsent";
import ConciergeChat from "./ConciergeChat";
import useMotionLite from "./useMotionLite";
import BuildSlotsTicker from "./BuildSlotsTicker";
import TechRoadmap from "./TechRoadmap";
import MaterialsProvenance from "./MaterialsProvenance";
import SustainabilityStory from "./SustainabilityStory";
import OwnersClub from "./OwnersClub";
import FeatureCarousel from "./FeatureCarousel";
import BrochureFlipbook from "./BrochureFlipbook";
import AuthModal from "./AuthModal";
import { clearAuthToken, getAuthToken, getAuthUser, fetchSettings } from "./api";
import IntroSequence from "./IntroSequence";
import ColorConfigurator from "./ColorConfigurator";
import Viewer360 from "./Viewer360";

const Gallery = lazy(() => import("./Gallery"));
const MaterialLibrary = lazy(() => import("./MaterialLibrary"));
const PressLogos = lazy(() => import("./PressLogos"));
const EngineeringHighlights = lazy(() => import("./EngineeringHighlights"));
const ExperienceGallery = lazy(() => import("./ExperienceGallery"));
const ImmersivePanel = lazy(() => import("./ImmersivePanel"));
const PressQuotes = lazy(() => import("./PressQuotes"));
const PrivateCollection = lazy(() => import("./PrivateCollection"));
const ShowroomLocator = lazy(() => import("./ShowroomLocator"));
const ConciergeBooking = lazy(() => import("./ConciergeBooking"));

function App() {
  const [availabilityMap, setAvailabilityMap] = useState({});
  const [contentBlocks, setContentBlocks] = useState([]);
  const [settings, setSettings] = useState({ order: [], visibility: {}, language: "EN" });
  const [isAdmin, setIsAdmin] = useState(false);
  const [theme, setTheme] = useState("night");
  const motionLite = useMotionLite();
  const [authOpen, setAuthOpen] = useState(false);
  const [role, setRole] = useState(localStorage.getItem("aurum_role") || "guest");
  const [username, setUsername] = useState(getAuthUser() || "");
  const [themeOverride, setThemeOverride] = useState(localStorage.getItem("aurum_theme_override") || "");

  const cars = [
    {
      name: "Aurora GT",
      description: "The pinnacle of speed and elegance.",
      image: assets.cars[0],
    },
    {
      name: "Eclipse X",
      description: "Luxury meets performance in perfect harmony.",
      image: assets.cars[1],
    },
    {
      name: "Vortex R",
      description: "Engineering excellence, sculpted to perfection.",
      image: assets.cars[2],
    },
    {
      name: "Zenith S",
      description: "Unparalleled performance with supreme style.",
      image: assets.cars[3],
    },
  ];

  const contentBySection = useMemo(() => {
    return contentBlocks.reduce((acc, block) => {
      if (block.visible === false) return acc;
      if (!acc[block.section]) acc[block.section] = [];
      acc[block.section].push(block);
      return acc;
    }, {});
  }, [contentBlocks]);

  const modelGalleryMap = useMemo(() => {
    const items = contentBySection.model_gallery || [];
    return items.reduce((acc, item) => {
      const model = item.title || "Model";
      if (!acc[model]) acc[model] = [];
      if (item.mediaUrl) acc[model].push(item.mediaUrl);
      return acc;
    }, {});
  }, [contentBySection]);

  useEffect(() => {
    setIsAdmin(new URLSearchParams(window.location.search).has("admin"));

    fetchAvailability()
      .then((data) => {
        const map = (data.items || []).reduce((acc, item) => {
          acc[item.model] = item;
          return acc;
        }, {});
        setAvailabilityMap(map);
      })
      .catch(() => {});

    const lang = localStorage.getItem("aurum_lang") || "EN";
    fetchContent(undefined, lang.toLowerCase())
      .then((data) => setContentBlocks(data.items || []))
      .catch(() => {});
    fetchSettings()
      .then((data) => {
        const map = (data.items || []).reduce((acc, item) => {
          acc[item.key] = item.value;
          return acc;
        }, {});
        setSettings((prev) => ({ ...prev, ...map }));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const hour = new Date().getHours();
    setTheme(hour >= 6 && hour <= 18 ? "day" : "night");
  }, []);

  useEffect(() => {
    const next = themeOverride || theme;
    document.body.classList.toggle("theme-day", next === "day");
    document.body.classList.toggle("theme-atelier", next === "atelier");
  }, [theme, themeOverride]);

  useEffect(() => {
    const handler = (event) => {
      if (typeof event.detail === "string") {
        setThemeOverride(event.detail);
        localStorage.setItem("aurum_theme_override", event.detail);
      }
    };
    window.addEventListener("aurum:theme", handler);
    return () => window.removeEventListener("aurum:theme", handler);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("motion-lite", motionLite);
  }, [motionLite]);

  useEffect(() => {
    const handler = (event) => {
      const x = Math.max(-10, Math.min(10, (event.beta || 0) / 4));
      const y = Math.max(-10, Math.min(10, (event.gamma || 0) / 4));
      document.documentElement.style.setProperty("--tilt-x", `${x}deg`);
      document.documentElement.style.setProperty("--tilt-y", `${y}deg`);
    };
    window.addEventListener("deviceorientation", handler);
    return () => window.removeEventListener("deviceorientation", handler);
  }, []);

  const handleHeroPrimary = () =>
    trackEvent({ eventName: "hero_explore_models", metadata: { location: "hero" } }).catch(() => {});
  const handleHeroSecondary = () =>
    trackEvent({ eventName: "hero_book_test_drive", metadata: { location: "hero" } }).catch(() => {});

  return (
    <div className={`relative text-white theme-${theme}`}>
      <a href="#models" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <CinematicCursor />
      <SectionTracker />
      <AmbientAudio />
      <CookieConsent />
      <ConciergeChat />
      <BuildSlotsTicker />
      <IntroSequence />
      <Navbar
        onLogin={() => setAuthOpen(true)}
        onLogout={() => {
          clearAuthToken();
          localStorage.removeItem("aurum_role");
          localStorage.removeItem("aurum_user");
          setRole("guest");
          setUsername("");
          window.history.replaceState({}, "", window.location.pathname);
          setIsAdmin(false);
        }}
        isAuthenticated={Boolean(getAuthToken())}
        username={username}
      />
      {authOpen ? (
        <AuthModal
          onClose={() => setAuthOpen(false)}
          onSuccess={(data) => {
            setAuthOpen(false);
            setRole(data.role);
            setUsername(data.username);
            if (data.role === "admin") {
              window.history.replaceState({}, "", `${window.location.pathname}?admin=1`);
            }
          }}
        />
      ) : null}
      {role === "admin" && isAdmin ? <AdminPanel /> : null}
      <main>
        {(
          settings.order.length
            ? settings.order
            : [
                "hero",
                "color-config",
                "viewer360",
                "models",
                "performance",
                "performance_lab",
                "technology",
                "craftsmanship",
                "materials",
                "press",
                "press-logos",
                "gallery",
                "engineering",
                "telemetry",
                "testimonials",
                "video-testimonials",
                "configurator",
                "experience_gallery",
                "immersive",
                "press_quotes",
                "private_collection",
                "awards",
                "storyboard",
                "carousel",
                "flipbook",
                "owners-club",
                "roadmap",
                "provenance",
                "sustainability",
                "showroom",
                "concierge",
                "experience",
              ]
        )
          .filter((id) => settings.visibility?.[id] !== false)
          .map((id) => {
            switch (id) {
              case "hero":
                return (
                  <Hero
                    key={id}
                    onPrimaryClick={handleHeroPrimary}
                    onSecondaryClick={handleHeroSecondary}
                    content={contentBySection.hero}
                  />
                );
              case "color-config":
                return <ColorConfigurator key={id} />;
              case "viewer360":
                return <Viewer360 key={id} />;
              case "models":
                return (
                  <CarShowcase
                    key={id}
                    cars={cars}
                    availabilityMap={availabilityMap}
                    content={contentBySection.models}
                    modelGalleryMap={modelGalleryMap}
                  />
                );
              case "performance":
                return <Performance key={id} content={contentBySection.performance} />;
              case "performance_lab":
                return <PerformanceLab key={id} content={contentBySection.performance_lab} />;
              case "technology":
                return <Technology key={id} content={contentBySection.technology} />;
              case "craftsmanship":
                return <Craftsmanship key={id} content={contentBySection.craftsmanship} />;
              case "materials":
                return (
                  <Suspense key={id} fallback={<div className="h-20" />}>
                    <MaterialLibrary content={contentBySection.materials} />
                  </Suspense>
                );
              case "press":
                return <TrustStrip key={id} content={contentBySection.press} />;
              case "press-logos":
                return (
                  <Suspense key={id} fallback={<div className="h-20" />}>
                    <PressLogos />
                  </Suspense>
                );
              case "gallery":
                return (
                  <Suspense key={id} fallback={<div className="h-20" />}>
                    <Gallery content={contentBySection.gallery} />
                  </Suspense>
                );
              case "engineering":
                return (
                  <Suspense key={id} fallback={<div className="h-20" />}>
                    <EngineeringHighlights content={contentBySection.engineering} />
                  </Suspense>
                );
              case "telemetry":
                return <TelemetryGraph key={id} />;
              case "testimonials":
                return <Testimonials key={id} content={contentBySection.testimonials} />;
              case "video-testimonials":
                return <VideoTestimonials key={id} />;
              case "configurator":
                return <ConfiguratorTeaser key={id} content={contentBySection.configurator} />;
              case "experience_gallery":
                return (
                  <Suspense key={id} fallback={<div className="h-20" />}>
                    <ExperienceGallery content={contentBySection.experience_gallery} />
                  </Suspense>
                );
              case "immersive":
                return (
                  <Suspense key={id} fallback={<div className="h-20" />}>
                    <ImmersivePanel content={contentBySection.immersive} />
                  </Suspense>
                );
              case "press_quotes":
                return (
                  <Suspense key={id} fallback={<div className="h-20" />}>
                    <PressQuotes content={contentBySection.press_quotes} />
                  </Suspense>
                );
              case "private_collection":
                return (
                  <Suspense key={id} fallback={<div className="h-20" />}>
                    <PrivateCollection content={contentBySection.private_collection} />
                  </Suspense>
                );
              case "awards":
                return <AwardsStrip key={id} />;
              case "storyboard":
                return <ConceptStoryboard key={id} content={contentBySection.storyboard} />;
              case "carousel":
                return <FeatureCarousel key={id} />;
              case "flipbook":
                return <BrochureFlipbook key={id} />;
              case "owners-club":
                return <OwnersClub key={id} />;
              case "roadmap":
                return <TechRoadmap key={id} />;
              case "provenance":
                return <MaterialsProvenance key={id} />;
              case "sustainability":
                return <SustainabilityStory key={id} />;
              case "showroom":
                return (
                  <Suspense key={id} fallback={<div className="h-20" />}>
                    <ShowroomLocator />
                  </Suspense>
                );
              case "concierge":
                return (
                  <Suspense key={id} fallback={<div className="h-20" />}>
                    <ConciergeBooking />
                  </Suspense>
                );
              case "experience":
                return <ExperienceCTA key={id} content={contentBySection.experience} />;
              default:
                return null;
            }
          })}
      </main>
      <Footer />
    </div>
  );
}

export default App;
