const menuItems = [
  { label: "Dashboard", key: "Dashboard" },
  { label: "Courses", key: "Courses" },
  { label: "Progress", key: "Progress" },
  { label: "Settings", key: "Settings" },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">Quick Links</div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.key}
            className={item.key === activePage ? "sidebar-item active" : "sidebar-item"}
            onClick={() => onNavigate(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
