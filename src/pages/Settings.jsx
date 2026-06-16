import { useEffect, useState } from "react";

const STORAGE_KEY = "student-dashboard-settings";

const loadSettings = () => {
  if (typeof window === "undefined") return { notifications: true, darkMode: false };
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { notifications: true, darkMode: false };
  try {
    const state = JSON.parse(saved);
    return {
      notifications: typeof state.notifications === "boolean" ? state.notifications : true,
      darkMode: typeof state.darkMode === "boolean" ? state.darkMode : false,
    };
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return { notifications: true, darkMode: false };
  }
};

export default function Settings() {
  const initialState = loadSettings();
  const [notifications, setNotifications] = useState(initialState.notifications);
  const [darkMode, setDarkMode] = useState(initialState.darkMode);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ notifications, darkMode }));
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
  }, [notifications, darkMode]);

  return (
    <div className="page-panel">
      <h2>Settings</h2>
      <p>Update your preferences and account settings.</p>
      <div className="settings-grid">
        <div className="settings-card">
          <h3>Notifications</h3>
          <label className="toggle-row">
            <span>Receive alerts</span>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(event) => setNotifications(event.target.checked)}
            />
          </label>
        </div>
        <div className="settings-card">
          <h3>Theme</h3>
          <label className="toggle-row">
            <span>Dark mode</span>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={(event) => setDarkMode(event.target.checked)}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
