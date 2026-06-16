import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "student-dashboard-progress";
const defaultSessions = [
  { id: 1, label: "Homework review", minutes: 45 },
  { id: 2, label: "Practice quiz", minutes: 30 },
];

const loadSessions = () => {
  if (typeof window === "undefined") return defaultSessions;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return defaultSessions;
  try {
    return JSON.parse(saved);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return defaultSessions;
  }
};

export default function Progress() {
  const [sessions, setSessions] = useState(loadSessions);
  const [label, setLabel] = useState("");
  const [minutes, setMinutes] = useState(30);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }, [sessions]);

  const totalMinutes = useMemo(() => sessions.reduce((sum, item) => sum + item.minutes, 0), [sessions]);

  const addSession = (event) => {
    event.preventDefault();
    if (!label.trim()) return;
    setSessions((current) => [
      ...current,
      { id: Date.now(), label: label.trim(), minutes: parseInt(minutes, 10) },
    ]);
    setLabel("");
    setMinutes(30);
  };

  const removeSession = (id) => {
    setSessions((current) => current.filter((item) => item.id !== id));
  };

  return (
    <div className="page-panel">
      <h2>Progress</h2>
      <p>See your current study sessions and update your learning pace.</p>
      <div className="progress-summary">
        <span>Total study time</span>
        <strong>{totalMinutes} min</strong>
      </div>

      <form className="session-form" onSubmit={addSession}>
        <input
          type="text"
          value={label}
          placeholder="Session label"
          onChange={(event) => setLabel(event.target.value)}
        />
        <input
          type="number"
          min="5"
          step="5"
          value={minutes}
          onChange={(event) => setMinutes(event.target.value)}
        />
        <button type="submit" className="button button-primary">
          Add session
        </button>
      </form>

      <div className="progress-list">
        {sessions.map((item) => (
          <div key={item.id} className="progress-item">
            <div className="progress-label">
              <strong>{item.label}</strong>
              <span>{item.minutes} min</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${Math.min(item.minutes, 120) / 120 * 100}%` }} />
            </div>
            <button
              className="button button-secondary remove-btn"
              onClick={() => removeSession(item.id)}
              title="Remove session"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
