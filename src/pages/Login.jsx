import { useState } from "react";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (name.trim()) {
      onLogin(name.trim());
    }
  };

  return (
    <div className="login-card">
      <h1>Student Productivity Dashboard</h1>
      <p>Enter your name to continue.</p>
      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
          aria-label="Your name"
        />
        <button type="submit" className="button button-primary">
          Continue
        </button>
      </form>
    </div>
  );
}
