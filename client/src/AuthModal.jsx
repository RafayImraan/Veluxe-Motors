import { useState } from "react";
import { login, register, saveAuthToken } from "./api";
import Toast from "./Toast";

export default function AuthModal({ onClose, onSuccess }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [toast, setToast] = useState({ open: false, message: "", variant: "success" });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("Working...");
    try {
      if (mode === "register") {
        await register({ username, password });
        setMode("login");
        setStatus("Registered. Please log in.");
        setToast({ open: true, message: "Registration complete. Please log in.", variant: "success" });
        return;
      }
      const data = await login({ username, password });
      saveAuthToken(data.token);
      localStorage.setItem("aurum_role", data.role);
      localStorage.setItem("aurum_user", data.username);
      setStatus("Success");
      setToast({ open: true, message: "Welcome back. Access granted.", variant: "success" });
      onSuccess?.(data);
    } catch (error) {
      const message = error?.message || "Request failed";
      setStatus(message);
      setToast({ open: true, message, variant: "error" });
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 px-6 py-12 backdrop-blur">
      <div className="glass-panel w-full max-w-md rounded-3xl border border-white/10 p-8 text-sm text-white/70 lux-form max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            {mode === "login" ? "Admin Login" : "Register"}
          </p>
          <button type="button" className="text-white/60" onClick={onClose}>
            Close
          </button>
        </div>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <label className="lux-label">
            Username
            <input
              className="mt-2 lux-input"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </label>
          <label className="lux-label">
            Password
            <input
              type="password"
              className="mt-2 lux-input"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <button type="submit" className="btn-gold w-full">
            {mode === "login" ? "Login" : "Register"}
          </button>
          {status ? <p className="text-xs uppercase tracking-[0.3em] text-gold">{status}</p> : null}
        </form>
        <button
          type="button"
          className="mt-4 w-full text-xs uppercase tracking-[0.3em] text-white/60"
          onClick={() => setMode((prev) => (prev === "login" ? "register" : "login"))}
        >
          {mode === "login" ? "Need an account? Register" : "Already have an account? Login"}
        </button>
      </div>
      <Toast
        open={toast.open}
        message={toast.message}
        variant={toast.variant}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
