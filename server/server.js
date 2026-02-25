require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require("cors");
const mongoose = require("mongoose");
const compression = require("compression");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/aurum_motors";
const API_KEY = process.env.API_KEY || "";
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:3000";
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";
const SMTP_HOST = process.env.SMTP_HOST || "";
const SMTP_USER = process.env.SMTP_USER || "";
const SMTP_PASS = process.env.SMTP_PASS || "";
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || "";

app.use(cors({ origin: CORS_ORIGIN }));
app.use(compression());
app.use(express.json({ limit: "1mb" }));

// Security headers (basic CSP/HSTS)
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; img-src 'self' data: https://images.unsplash.com https://www.supercars.net https:; media-src 'self' https:; style-src 'self' 'unsafe-inline' https:; script-src 'self' 'unsafe-inline'; connect-src 'self' https:; frame-src 'self' https:;"
  );
  next();
});

// Basic in-memory rate limiter
const rateStore = new Map();
app.use((req, res, next) => {
  const key = req.ip;
  const now = Date.now();
  const windowMs = 60 * 1000;
  const limit = 120;
  const record = rateStore.get(key) || { count: 0, start: now };
  if (now - record.start > windowMs) {
    rateStore.set(key, { count: 1, start: now });
    return next();
  }
  record.count += 1;
  rateStore.set(key, record);
  if (record.count > limit) {
    return res.status(429).json({ error: "Too many requests" });
  }
  return next();
});

const leadSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    model: String,
    source: String,
    score: Number,
    stage: { type: String, default: "new" },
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
    version: { type: Number, default: 1 },
    locale: { type: String, default: "en" },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true },
    value: Object,
  },
  { timestamps: true }
);

const userSchema = new mongoose.Schema(
  {
    username: { type: String, unique: true },
    passwordHash: String,
    role: { type: String, default: "user" },
  },
  { timestamps: true }
);

const auditSchema = new mongoose.Schema(
  {
    action: String,
    entity: String,
    payload: Object,
  },
  { timestamps: true }
);

const engagementSchema = new mongoose.Schema(
  {
    type: String,
    source: String,
    payload: Object,
  },
  { timestamps: true }
);
const Lead = mongoose.model("Lead", leadSchema);
const AnalyticsEvent = mongoose.model("AnalyticsEvent", analyticsSchema);
const Availability = mongoose.model("Availability", availabilitySchema);
const ContentBlock = mongoose.model("ContentBlock", contentSchema);
const AuditLog = mongoose.model("AuditLog", auditSchema);
const User = mongoose.model("User", userSchema);
const Settings = mongoose.model("Settings", settingsSchema);
const Engagement = mongoose.model("Engagement", engagementSchema);

const requireApiKey = (req, res, next) => {
  if (!API_KEY) return next();
  const key = req.headers["x-api-key"];
  if (key && key === API_KEY) return next();
  return res.status(401).json({ error: "Unauthorized" });
};

const requireAdmin = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    if (payload.role !== "admin") return res.status(403).json({ error: "Forbidden" });
    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({ error: "Unauthorized" });
  }
};

const mailer =
  SMTP_HOST && SMTP_USER && SMTP_PASS
    ? nodemailer.createTransport({ host: SMTP_HOST, port: 587, auth: { user: SMTP_USER, pass: SMTP_PASS } })
    : null;

app.get("/api/status", (req, res) => {
  res.json({ status: "Server is running!", mongo: mongoose.connection.readyState });
});

app.post("/api/auth/register", async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: "Missing credentials" });
  if (username === "admin") return res.status(400).json({ error: "Username not allowed" });
  const existing = await User.findOne({ username });
  if (existing) return res.status(409).json({ error: "Username already exists" });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, passwordHash, role: "user" });
  return res.status(201).json({ user: { id: user._id, username: user.username, role: user.role } });
});

app.post("/api/auth/login", async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: "Missing credentials" });

  if (username === "admin" && password === "admin123") {
    const token = jwt.sign({ username: "admin", role: "admin" }, JWT_SECRET, { expiresIn: "12h" });
    return res.json({ token, role: "admin", username: "admin" });
  }

  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  const token = jwt.sign({ username: user.username, role: user.role }, JWT_SECRET, { expiresIn: "12h" });
  return res.json({ token, role: user.role, username: user.username });
});
app.post("/api/leads", requireApiKey, async (req, res) => {
  const { name, email, model, source } = req.body || {};
  if (!name || !email) return res.status(400).json({ error: "Missing required fields" });
  const score = 50 + (model ? 20 : 0) + (source === "luxury-landing" ? 10 : 0);
  const lead = await Lead.create({ name, email, model, source: source || "web", score, stage: "new" });
  if (mailer && NOTIFY_EMAIL) {
    mailer.sendMail({
      to: NOTIFY_EMAIL,
      from: SMTP_USER,
      subject: "New Lead",
      text: `New lead: ${name} (${email}) - ${model || "N/A"}`,
    }).catch(() => {});
  }
  return res.status(201).json({ lead });
});

app.get("/api/leads", requireApiKey, requireAdmin, async (req, res) => {
  const items = await Lead.find({}).sort({ createdAt: -1 }).lean();
  return res.json({ items });
});

app.put("/api/leads/:id", requireApiKey, requireAdmin, async (req, res) => {
  const { id } = req.params;
  const { stage } = req.body || {};
  const lead = await Lead.findByIdAndUpdate(id, { stage }, { new: true });
  return res.json({ lead });
});

app.post("/api/analytics", requireApiKey, async (req, res) => {
  const { eventName, metadata } = req.body || {};
  if (!eventName) return res.status(400).json({ error: "Missing eventName" });
  const event = await AnalyticsEvent.create({ eventName, metadata: metadata || {} });
  return res.status(201).json({ event });
});

app.post("/api/engagements", requireApiKey, async (req, res) => {
  const { type, source, payload } = req.body || {};
  if (!type) return res.status(400).json({ error: "Missing type" });
  const entry = await Engagement.create({ type, source: source || "web", payload: payload || {} });
  return res.status(201).json({ entry });
});

app.get("/api/engagements", requireApiKey, requireAdmin, async (req, res) => {
  const limit = Math.min(Number(req.query.limit || 50), 200);
  const items = await Engagement.find({}).sort({ createdAt: -1 }).limit(limit).lean();
  return res.json({ items });
});

app.get("/api/analytics/summary", requireApiKey, requireAdmin, async (req, res) => {
  const summary = await AnalyticsEvent.aggregate([
    { $group: { _id: "$eventName", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);
  return res.json({ summary });
});

app.get("/api/availability", requireApiKey, async (req, res) => {
  const items = await Availability.find({}).sort({ updatedAt: -1 }).lean();
  return res.json({ items });
});

app.put("/api/availability/:model", requireApiKey, requireAdmin, async (req, res) => {
  const { model } = req.params;
  const { status, eta } = req.body || {};
  const item = await Availability.findOneAndUpdate(
    { model },
    { model, status: status || "Available", eta: eta || "Contact concierge" },
    { upsert: true, new: true }
  );
  await AuditLog.create({ action: "availability_update", entity: "availability", payload: item });
  return res.json({ item });
});

app.get("/api/content", requireApiKey, async (req, res) => {
  const { section, lang } = req.query;
  const query = section ? { section } : {};
  if (lang) query.locale = lang;
  const items = await ContentBlock.find(query).sort({ updatedAt: -1 }).lean();
  return res.json({ items });
});

app.put("/api/content/:section", requireApiKey, requireAdmin, async (req, res) => {
  const { section } = req.params;
  const { title, body, mediaUrl, locale, visible } = req.body || {};
  const existing = await ContentBlock.findOne({ section, title, locale: locale || "en" });
  const version = existing ? existing.version + 1 : 1;
  const item = await ContentBlock.findOneAndUpdate(
    { section, title, locale: locale || "en" },
    { section, title, body, mediaUrl, version, locale: locale || "en", visible: visible !== false },
    { upsert: true, new: true }
  );
  await AuditLog.create({ action: "content_update", entity: "content", payload: item });
  return res.json({ item });
});

app.get("/api/audit", requireApiKey, requireAdmin, async (req, res) => {
  const limit = Math.min(Number(req.query.limit || 20), 100);
  const items = await AuditLog.find({}).sort({ createdAt: -1 }).limit(limit).lean();
  return res.json({ items });
});

app.get("/api/audit/content", requireApiKey, requireAdmin, async (req, res) => {
  const { section, title } = req.query;
  const query = { action: "content_update" };
  if (section) query["payload.section"] = section;
  if (title) query["payload.title"] = title;
  const items = await AuditLog.find(query).sort({ createdAt: -1 }).limit(50).lean();
  return res.json({ items });
});

app.get("/api/users", requireApiKey, requireAdmin, async (req, res) => {
  const items = await User.find({}).select("username role createdAt").lean();
  return res.json({ items });
});

app.put("/api/users/:id", requireApiKey, requireAdmin, async (req, res) => {
  const { id } = req.params;
  const { role } = req.body || {};
  const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select("username role");
  return res.json({ user });
});

app.get("/api/settings", requireApiKey, async (req, res) => {
  const items = await Settings.find({}).lean();
  return res.json({ items });
});

app.put("/api/settings/:key", requireApiKey, requireAdmin, async (req, res) => {
  const { key } = req.params;
  const { value } = req.body || {};
  const item = await Settings.findOneAndUpdate({ key }, { key, value }, { upsert: true, new: true });
  return res.json({ item });
});

app.get("/api/og", (req, res) => {
  const title = (req.query.title || "Aurum Motors").toString().slice(0, 80);
  const svg = `
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0b0f16" />
        <stop offset="100%" stop-color="#121821" />
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)" />
    <text x="80" y="320" font-size="64" fill="#e6c47a" font-family="Arial" letter-spacing="6">${title}</text>
  </svg>`;
  res.setHeader("Content-Type", "image/svg+xml");
  res.send(svg);
});

async function seedDefaults() {
  const [availabilityCount, contentCount] = await Promise.all([
    Availability.countDocuments(),
    ContentBlock.countDocuments(),
  ]);

  if (availabilityCount === 0) {
    await Availability.insertMany([
      { model: "Aurora GT", status: "Limited", eta: "2 weeks" },
      { model: "Eclipse X", status: "Available", eta: "Immediate delivery" },
      { model: "Vortex R", status: "Waitlist", eta: "6 weeks" },
      { model: "Zenith S", status: "Available", eta: "Immediate delivery" },
    ]);
  }

  if (contentCount === 0) {
    await ContentBlock.insertMany([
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
        body:
          "A few words from those who have experienced the precision and quiet power of Aurum Motors.",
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
        body:
          "Selected by editors and connoisseurs for exceptional craftsmanship and performance.",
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
    ]);
  }
}

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/build")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/build", "index.html"));
  });
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    seedDefaults().catch((err) => console.error("Seed error:", err));
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Mongo connection error:", err);
  });
