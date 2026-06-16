export default function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <div className="brand">Student Dashboard</div>
      <div className="nav-actions">
        {user ? (
          <>
            <span className="user-label">Signed in as {user}</span>
            <button className="button button-secondary" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <span className="user-label">Please log in to continue</span>
        )}
      </div>
    </header>
  );
}
