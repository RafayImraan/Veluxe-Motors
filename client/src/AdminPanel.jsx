import { useEffect, useState } from "react";
import { fetchAvailability, fetchContent, updateAvailability, updateContent, getAuthToken, fetchLeads, updateLeadStage, fetchUsers, updateUserRole, fetchSettings, updateSettings, fetchEngagements } from "./api";

export default function AdminPanel() {
  const [content, setContent] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [status, setStatus] = useState("");
  const [analytics, setAnalytics] = useState([]);
  const [audit, setAudit] = useState([]);
  const [leads, setLeads] = useState([]);
  const [users, setUsers] = useState([]);
  const [settings, setSettings] = useState({ order: "", visibility: "" });
  const [engagements, setEngagements] = useState([]);

  const [contentForm, setContentForm] = useState({
    section: "hero",
    title: "",
    body: "",
    mediaUrl: "",
  });

  const [availabilityForm, setAvailabilityForm] = useState({
    model: "Aurora GT",
    status: "Available",
    eta: "",
  });

  useEffect(() => {
    fetchContent()
      .then((data) => setContent(data.items || []))
      .catch(() => {});
    fetchAvailability()
      .then((data) => setAvailability(data.items || []))
      .catch(() => {});
    fetch(`${process.env.REACT_APP_API_BASE_URL || "http://localhost:5000"}/api/analytics/summary`, {
      headers: {
        "x-api-key": process.env.REACT_APP_API_KEY || "",
        Authorization: `Bearer ${getAuthToken() || ""}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setAnalytics(data.summary || []))
      .catch(() => {});
    fetch(`${process.env.REACT_APP_API_BASE_URL || "http://localhost:5000"}/api/audit?limit=10`, {
      headers: {
        "x-api-key": process.env.REACT_APP_API_KEY || "",
        Authorization: `Bearer ${getAuthToken() || ""}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setAudit(data.items || []))
      .catch(() => {});
    fetchLeads()
      .then((data) => setLeads(data.items || []))
      .catch(() => {});
    fetchUsers()
      .then((data) => setUsers(data.items || []))
      .catch(() => {});
    fetchSettings()
      .then((data) => {
        const map = (data.items || []).reduce((acc, item) => {
          acc[item.key] = item.value;
          return acc;
        }, {});
        setSettings({
          order: JSON.stringify(map.order || [], null, 2),
          visibility: JSON.stringify(map.visibility || {}, null, 2),
        });
      })
      .catch(() => {});
    fetchEngagements()
      .then((data) => setEngagements(data.items || []))
      .catch(() => {});
  }, []);

  const handleContentSubmit = async (event) => {
    event.preventDefault();
    setStatus("Saving content...");
    try {
      await updateContent(contentForm.section, contentForm);
      const data = await fetchContent();
      setContent(data.items || []);
      setStatus("Content saved.");
    } catch (error) {
      setStatus("Content save failed.");
    }
  };

  const handleAvailabilitySubmit = async (event) => {
    event.preventDefault();
    setStatus("Saving availability...");
    try {
      await updateAvailability(availabilityForm.model, availabilityForm);
      const data = await fetchAvailability();
      setAvailability(data.items || []);
      setStatus("Availability saved.");
    } catch (error) {
      setStatus("Availability save failed.");
    }
  };

  const handleSettingsSubmit = async (event) => {
    event.preventDefault();
    try {
      const order = JSON.parse(settings.order || "[]");
      const visibility = JSON.parse(settings.visibility || "{}");
      await updateSettings("order", order);
      await updateSettings("visibility", visibility);
      setStatus("Settings saved.");
    } catch {
      setStatus("Settings save failed.");
    }
  };

  return (
    <section className="relative bg-black py-16" id="admin">
      <div className="absolute inset-0 light-streaks opacity-50" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2">
        <div className="glass-panel rounded-3xl border border-white/10 p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Admin Content</p>
          <form className="mt-6 grid gap-4 text-sm text-white/70" onSubmit={handleContentSubmit}>
            <label className="lux-label">
              Section
              <select
                className="mt-2 lux-input"
                value={contentForm.section}
                onChange={(event) => setContentForm({ ...contentForm, section: event.target.value })}
              >
                <option value="hero">Hero</option>
                <option value="models">Models</option>
                <option value="performance">Performance</option>
                <option value="performance_lab">Performance Lab</option>
                <option value="technology">Technology</option>
                <option value="craftsmanship">Craftsmanship</option>
                <option value="gallery">Gallery</option>
                <option value="testimonials">Testimonials</option>
                <option value="configurator">Configurator</option>
                <option value="experience_gallery">Experience Gallery</option>
                <option value="immersive">Immersive</option>
                <option value="press">Press</option>
                <option value="press_quotes">Press Quotes</option>
                <option value="private_collection">Private Collection</option>
                <option value="experience">Experience CTA</option>
              </select>
            </label>
            <label className="lux-label">
              Title
              <input
                className="mt-2 lux-input"
                value={contentForm.title}
                onChange={(event) => setContentForm({ ...contentForm, title: event.target.value })}
                placeholder="Section title"
              />
            </label>
            <label className="lux-label">
              Body
              <textarea
                className="mt-2 lux-input"
                value={contentForm.body}
                onChange={(event) => setContentForm({ ...contentForm, body: event.target.value })}
                placeholder="Section body copy"
              />
            </label>
            <label className="lux-label">
              Media URL
              <input
                className="mt-2 lux-input"
                value={contentForm.mediaUrl}
                onChange={(event) => setContentForm({ ...contentForm, mediaUrl: event.target.value })}
                placeholder="/images/your-asset.jpg"
              />
            </label>
            <button type="submit" className="btn-gold w-fit">
              Save Content
            </button>
          </form>
        </div>

        <div className="glass-panel rounded-3xl border border-white/10 p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Availability</p>
          <form className="mt-6 grid gap-4 text-sm text-white/70" onSubmit={handleAvailabilitySubmit}>
            <label className="lux-label">
              Model
              <input
                className="mt-2 lux-input"
                value={availabilityForm.model}
                onChange={(event) => setAvailabilityForm({ ...availabilityForm, model: event.target.value })}
                placeholder="Aurora GT"
              />
            </label>
            <label className="lux-label">
              Status
              <input
                className="mt-2 lux-input"
                value={availabilityForm.status}
                onChange={(event) => setAvailabilityForm({ ...availabilityForm, status: event.target.value })}
                placeholder="Available"
              />
            </label>
            <label className="lux-label">
              ETA
              <input
                className="mt-2 lux-input"
                value={availabilityForm.eta}
                onChange={(event) => setAvailabilityForm({ ...availabilityForm, eta: event.target.value })}
                placeholder="4 weeks"
              />
            </label>
            <button type="submit" className="btn-gold w-fit">
              Save Availability
            </button>
          </form>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-6xl px-6 text-xs uppercase tracking-[0.3em] text-white/60">
        {status}
      </div>

      <div className="relative mx-auto mt-6 grid max-w-6xl gap-8 px-6 text-xs text-white/50 md:grid-cols-2">
        <div>
          <p>Content blocks: {content.length} · Availability entries: {availability.length}</p>
          <div className="mt-3 space-y-2">
            <p className="text-gold">Analytics Summary</p>
            {analytics.map((item) => (
              <p key={item._id}>
                {item._id}: {item.count}
              </p>
            ))}
          </div>
        </div>
        <div>
          <p className="text-gold">Recent Audit Log</p>
          <div className="mt-3 space-y-2">
            {audit.map((item) => (
              <p key={item._id}>
                {item.action} · {new Date(item.createdAt).toLocaleString()}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-10 grid max-w-6xl gap-8 px-6 text-xs text-white/60 md:grid-cols-2">
        <div className="glass-panel rounded-3xl border border-white/10 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Settings</p>
          <form className="mt-4 grid gap-4" onSubmit={handleSettingsSubmit}>
            <label className="lux-label">
              Section Order (JSON array)
              <textarea
                className="mt-2 lux-input min-h-[140px]"
                value={settings.order}
                onChange={(event) => setSettings((prev) => ({ ...prev, order: event.target.value }))}
              />
            </label>
            <label className="lux-label">
              Visibility (JSON object)
              <textarea
                className="mt-2 lux-input min-h-[140px]"
                value={settings.visibility}
                onChange={(event) => setSettings((prev) => ({ ...prev, visibility: event.target.value }))}
              />
            </label>
            <button type="submit" className="btn-gold w-fit">
              Save Settings
            </button>
          </form>
        </div>

        <div className="glass-panel rounded-3xl border border-white/10 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Leads Pipeline</p>
          <div className="mt-4 space-y-3">
            {leads.slice(0, 10).map((lead) => (
              <div key={lead._id} className="flex items-center justify-between">
                <span>{lead.name}</span>
                <select
                  className="lux-input w-40"
                  value={lead.stage || "new"}
                  onChange={(event) => {
                    updateLeadStage(lead._id, event.target.value)
                      .then((res) => {
                        setLeads((prev) =>
                          prev.map((item) => (item._id === lead._id ? res.lead : item))
                        );
                      })
                      .catch(() => {});
                  }}
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="booked">Booked</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-6xl px-6 text-xs text-white/60">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">User Roles</p>
        <div className="mt-4 space-y-3">
          {users.map((user) => (
            <div key={user._id} className="flex items-center justify-between">
              <span>{user.username}</span>
              <select
                className="lux-input w-40"
                value={user.role}
                onChange={(event) => {
                  updateUserRole(user._id, event.target.value)
                    .then((res) => {
                      setUsers((prev) =>
                        prev.map((item) => (item._id === user._id ? res.user : item))
                      );
                    })
                    .catch(() => {});
                }}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-6xl px-6 text-xs text-white/60">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">Engagements</p>
        <div className="mt-4 space-y-2">
          {engagements.map((entry) => (
            <div key={entry._id} className="flex items-center justify-between">
              <span>{entry.type}</span>
              <span className="text-white/40">{new Date(entry.createdAt).toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
