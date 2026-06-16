import { useEffect, useState } from "react";

const STORAGE_KEY = "student-dashboard-dashboard";

const loadDashboardState = () => {
  if (typeof window === "undefined") return { notes: "", focusHours: 2 };
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { notes: "", focusHours: 2 };
  try {
    const state = JSON.parse(saved);
    return {
      notes: state?.notes ?? "",
      focusHours: typeof state?.focusHours === "number" ? state.focusHours : 2,
    };
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return { notes: "", focusHours: 2 };
  }
};

const getRealTimeStats = () => {
  const coursesData = localStorage.getItem("student-dashboard-courses");
  const progressData = localStorage.getItem("student-dashboard-progress");

  let activeCourses = 0;
  let avgProgress = 0;

  if (coursesData) {
    try {
      const courses = JSON.parse(coursesData);
      activeCourses = courses.length;
      if (courses.length > 0) {
        avgProgress = Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length);
      }
    } catch {
      // Silent fallback
    }
  }

  let totalStudyTime = 0;

  if (progressData) {
    try {
      const sessions = JSON.parse(progressData);
      totalStudyTime = sessions.reduce((sum, s) => sum + s.minutes, 0);
    } catch {
      // Silent fallback
    }
  }

  return {
    activeCourses,
    avgProgress,
    totalStudyTime,
  };
};

export default function Dashboard({ user }) {
  const initialState = loadDashboardState();
  const [notes, setNotes] = useState(initialState.notes);
  const [focusHours, setFocusHours] = useState(initialState.focusHours);
  const [stats, setStats] = useState(getRealTimeStats());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ notes, focusHours }));
  }, [notes, focusHours]);

  useEffect(() => {
    const updateStats = () => {
      setStats(getRealTimeStats());
    };

    // Update stats immediately
    updateStats();

    // Listen for storage changes from other tabs/windows
    window.addEventListener("storage", updateStats);

    // Poll for local changes every 500ms
    const interval = setInterval(updateStats, 500);

    return () => {
      window.removeEventListener("storage", updateStats);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="page-panel">
      <div className="dashboard-header">
        <div>
          <h2>Welcome back, {user}!</h2>
          <p>Track your assignments, classes, and productivity all in one place.</p>
        </div>
        <div className="focus-card">
          <span>Weekly focus target</span>
          <strong>{focusHours} hours</strong>
          <input
            type="range"
            min="1"
            max="10"
            value={focusHours}
            onChange={(event) => setFocusHours(parseInt(event.target.value, 10))}
          />
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <strong>{stats.activeCourses}</strong>
          <span>Active courses</span>
        </div>
        <div className="stat-card">
          <strong>{stats.avgProgress}%</strong>
          <span>Average progress</span>
        </div>
        <div className="stat-card">
          <strong>{stats.totalStudyTime} min</strong>
          <span>Total study time</span>
        </div>
      </div>

      <div className="notes-card">
        <h3>Quick Notes</h3>
        <textarea
          value={notes}
          rows="6"
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Capture deadlines, reminders, or study goals..."
        />
      </div>
    </div>
  );
}
