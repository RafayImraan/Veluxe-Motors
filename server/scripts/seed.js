require("dotenv").config();
const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/aurum_motors";
const RESET = process.env.SEED_RESET === "true";

const leadSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    model: String,
    source: String,
  },
  { timestamps: true }
);

const analyticsSchema = new mongoose.Schema(
  {
    eventName: String,
    metadata: Object,
  },
  { timestamps: true }
);

const availabilitySchema = new mongoose.Schema(
  {
    model: String,
    status: String,
    eta: String,
  },
  { timestamps: true }
);

const contentSchema = new mongoose.Schema(
  {
    section: String,
    title: String,
    body: String,
    mediaUrl: String,
  },
  { timestamps: true }
);

const Lead = mongoose.model("Lead", leadSchema);
const AnalyticsEvent = mongoose.model("AnalyticsEvent", analyticsSchema);
const Availability = mongoose.model("Availability", availabilitySchema);
const ContentBlock = mongoose.model("ContentBlock", contentSchema);

const availabilitySeed = [
  { model: "Aurora GT", status: "Limited", eta: "2 weeks" },
  { model: "Eclipse X", status: "Available", eta: "Immediate delivery" },
  { model: "Vortex R", status: "Waitlist", eta: "6 weeks" },
  { model: "Zenith S", status: "Available", eta: "Immediate delivery" },
];

const contentSeed = [
  {
    section: "hero",
    title: "Cinematic Luxury, Engineered for Velocity",
    body:
      "Experience an immersive fusion of bespoke craftsmanship, adaptive intelligence, and elite performance. Precision-built for those who demand more than a drive.",
  },
  {
    section: "models",
    title: "Flagship Models, Crafted for Distinction",
    body:
      "Explore our curated portfolio of performance masterpieces. Each profile is sculpted for power, precision, and cinematic presence.",
  },
  {
    section: "performance",
    title: "Power, Precision, Presence",
    body:
      "Every system is designed to feel effortless and exact. Accelerate with authority, glide with poise, and command with confidence.",
  },
  {
    section: "technology",
    title: "Intelligence, Elevated",
    body:
      "Advanced systems merge luxury with intelligence, delivering an intuitive, immersive experience that anticipates every move.",
  },
  {
    section: "experience",
    title: "Reserve a Private Test Drive",
    body:
      "Step into the Aurum experience with a curated drive session, bespoke consultation, and private showroom access. Every detail is tailored to your vision.",
  },
  {
    section: "craftsmanship",
    title: "An Atelier of Precision and Texture",
    body:
      "Every surface is engineered to feel tailored, from micro-stitched leathers to sculpted metals. We obsess over tactile refinement.",
    mediaUrl: "/images/craftsmanship.svg",
  },
  {
    section: "gallery",
    title: "Cinematic Moments, Captured",
    body:
      "A curated look at performance design, sculpted lines, and immersive interiors. Replace with your studio imagery anytime.",
  },
  { section: "gallery", title: "Gallery Image 1", mediaUrl: "/images/hero-poster.svg" },
  { section: "gallery", title: "Gallery Image 2", mediaUrl: "/images/car1.svg" },
  { section: "gallery", title: "Gallery Image 3", mediaUrl: "/images/car2.svg" },
  { section: "gallery", title: "Gallery Image 4", mediaUrl: "/images/car3.svg" },
  { section: "gallery", title: "Gallery Image 5", mediaUrl: "/images/car4.svg" },
  { section: "gallery", title: "Gallery Image 6", mediaUrl: "/images/detail-tech.svg" },
  {
    section: "testimonials",
    title: "The Aurum Standard, Told by Owners",
    body: "A few words from those who have experienced the precision and quiet power of Aurum Motors.",
  },
  {
    section: "configurator",
    title: "Compose Your Signature Specification",
    body:
      "Begin with a curated palette of materials, performance upgrades, and atelier detailing. A concierge will refine every element with you.",
  },
  {
    section: "performance_lab",
    title: "Dynamic Systems, Precisely Tuned",
    body:
      "From launch control to adaptive damping, every system is tuned to deliver composed acceleration and effortless command.",
  },
  {
    section: "press",
    title: "Recognized by the Luxury Vanguard",
    body: "Selected by editors and connoisseurs for exceptional craftsmanship and performance.",
  },
  {
    section: "experience_gallery",
    title: "A Curated Journey, Designed Around You",
    body:
      "From the first consultation to the final reveal, your experience is built around personal selection, private previews, and concierge support.",
    mediaUrl: "/images/experience.svg",
  },
  {
    section: "immersive",
    title: "A Cinematic Stage for Performance",
    body:
      "We blend motion, light, and material into a digital experience that mirrors the precision of the vehicles themselves.",
  },
  {
    section: "press_quotes",
    title: "Editorial Voices, Curated",
    body: "Trusted publications highlight the craft, the performance, and the experience.",
  },
  { section: "testimonials", title: "Isabella V.", body: "Aurum delivers quiet confidence.", mediaUrl: "Collector" },
  { section: "testimonials", title: "Marcus L.", body: "Precision and poise in every detail.", mediaUrl: "Performance Director" },
  { section: "testimonials", title: "Elena C.", body: "A theater of performance and design.", mediaUrl: "Luxury Buyer" },
  { section: "model_gallery", title: "Aurora GT", mediaUrl: "https://www.supercars.net/blog/wp-content/uploads/2024/01/2026-Zenvo-Aurora-Agil-002-2160-2048x1152.jpg" },
  { section: "model_gallery", title: "Aurora GT", mediaUrl: "https://www.supercars.net/blog/wp-content/uploads/2021/06/A-Passion-for-Elagance-1.jpg" },
  { section: "model_gallery", title: "Eclipse X", mediaUrl: "https://www.supercars.net/blog/wp-content/uploads/2021/06/A-Passion-for-Elagance-1.jpg" },
  { section: "model_gallery", title: "Vortex R", mediaUrl: "https://www.supercars.net/blog/wp-content/uploads/2015/12/968402-770x683.jpg" },
  { section: "model_gallery", title: "Zenith S", mediaUrl: "https://www.supercars.net/blog/wp-content/uploads/2024/07/Lamborghini-Revuelto.jpg" },
  {
    section: "materials",
    title: "Textures Curated for Bespoke Interiors",
    body: "Swipe through signature finishes and bespoke materials tailored to each build.",
  },
  {
    section: "engineering",
    title: "Engineering Highlights, Micro-Precision",
    body: "Short cinematic loops reveal the intelligence behind every component.",
  },
  {
    section: "storyboard",
    title: "From Sketch to Signature Reveal",
    body: "A cinematic progression of craft, from first pencil stroke to final reveal.",
  },
  {
    section: "roadmap",
    title: "Innovation Pipeline",
    body: "A preview of what we are preparing next.",
  },
  {
    section: "provenance",
    title: "Traceable Luxury Craft",
    body: "Materials sourced with transparency and precision.",
  },
  {
    section: "sustainability",
    title: "Crafted with Responsibility",
    body: "Luxury and responsibility aligned through every stage of craftsmanship.",
  },
  {
    section: "private_collection",
    title: "Limited Series, Reserved for Collectors",
    body: "A curated line of limited releases, crafted in collaboration with select collectors.",
  },
  { section: "private_collection", title: "Obsidian Series", mediaUrl: "/images/car1.svg" },
  { section: "private_collection", title: "Auric Edition", mediaUrl: "/images/car2.svg" },
  { section: "private_collection", title: "Nightfall Line", mediaUrl: "/images/car3.svg" },
];

async function run() {
  await mongoose.connect(MONGO_URI);

  if (RESET) {
    await Promise.all([
      Lead.deleteMany({}),
      AnalyticsEvent.deleteMany({}),
      Availability.deleteMany({}),
      ContentBlock.deleteMany({}),
    ]);
  }

  const [availabilityCount, contentCount] = await Promise.all([
    Availability.countDocuments(),
    ContentBlock.countDocuments(),
  ]);

  if (availabilityCount === 0) {
    await Availability.insertMany(availabilitySeed);
  }

  if (contentCount === 0) {
    await ContentBlock.insertMany(contentSeed);
  }

  await mongoose.disconnect();
}

run()
  .then(() => {
    console.log("Seed complete.");
  })
  .catch((err) => {
    console.error("Seed error:", err);
    process.exitCode = 1;
  });
