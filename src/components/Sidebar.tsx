import { NavLink } from "react-router-dom";
import { DOCS } from "../docsIndex";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebarHeader">
        <div className="brand">PFM Documentation</div>
        <div className="hint">Search (Ctrl+K) — optional</div>
      </div>

      <nav className="nav">
        {DOCS.map((d) => (
          <NavLink
            key={d.slug}
            to={d.slug}
            className={({ isActive }) => (isActive ? "navItem active" : "navItem")}
            end={d.slug === "/"}
          >
            {d.title}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
