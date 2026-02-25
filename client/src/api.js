const API_BASE = process.env.REACT_APP_API_BASE_URL || "http://localhost:5000";
const API_KEY = process.env.REACT_APP_API_KEY || "";
const AUTH_TOKEN_KEY = "aurum_auth_token";

async function request(path, options = {}) {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  const headers = {
    "Content-Type": "application/json",
    ...(API_KEY ? { "x-api-key": API_KEY } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Request failed");
  }

  if (response.status === 204) return null;
  return response.json();
}

export function createLead(payload) {
  return request("/api/leads", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function trackEvent(payload) {
  return request("/api/analytics", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchAvailability() {
  return request("/api/availability", {
    method: "GET",
  });
}

export function fetchContent(section, lang) {
  const params = [];
  if (section) params.push(`section=${encodeURIComponent(section)}`);
  if (lang) params.push(`lang=${encodeURIComponent(lang)}`);
  const query = params.length ? `?${params.join("&")}` : "";
  return request(`/api/content${query}`, {
    method: "GET",
  });
}

export function updateContent(section, payload) {
  return request(`/api/content/${encodeURIComponent(section)}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function updateAvailability(model, payload) {
  return request(`/api/availability/${encodeURIComponent(model)}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function login(payload) {
  return request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function register(payload) {
  return request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function saveAuthToken(token) {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
}

export function clearAuthToken() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
}

export function getAuthToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function getAuthUser() {
  return localStorage.getItem("aurum_user");
}

export function fetchSettings() {
  return request("/api/settings", { method: "GET" });
}

export function updateSettings(key, value) {
  return request(`/api/settings/${encodeURIComponent(key)}`, {
    method: "PUT",
    body: JSON.stringify({ value }),
  });
}

export function fetchLeads() {
  return request("/api/leads", { method: "GET" });
}

export function updateLeadStage(id, stage) {
  return request(`/api/leads/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify({ stage }),
  });
}

export function fetchUsers() {
  return request("/api/users", { method: "GET" });
}

export function updateUserRole(id, role) {
  return request(`/api/users/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify({ role }),
  });
}

export function createEngagement(payload) {
  return request("/api/engagements", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchEngagements(limit = 50) {
  return request(`/api/engagements?limit=${limit}`, {
    method: "GET",
  });
}
