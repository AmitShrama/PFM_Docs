import { NavLink } from "react-router-dom";
import { useMemo, useState } from "react";
import { DOCS } from "../docsIndex";

export default function Sidebar({
  theme,
  setTheme,
  mobileOpen,
  setMobileOpen,
}: {
  theme: "dark" | "light";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  const [query, setQuery] = useState("");

  const filteredDocs = useMemo(() => {
    if (!query.trim()) return DOCS;
    const q = query.toLowerCase();
    return DOCS.filter(
      (d) => d.title.toLowerCase().includes(q) || d.slug.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`sidebarOverlay ${mobileOpen ? "show" : ""}`}
        onClick={() => setMobileOpen(false)}
      />

      <aside className={`sidebar ${theme} ${mobileOpen ? "open" : ""}`}>
        <div className="sidebarHeader">
          <div className="brandRow">
            <div className="brand">PFM Documentation</div>

            {/* Mobile close */}
            <button
              className="iconBtn mobileOnly"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <div className="sideSearch">
            <span className="searchIcon">🔍</span>
            <input
              className="sideSearchInput"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <kbd className="kbd">Ctrl</kbd>
            <kbd className="kbd">K</kbd>
          </div>
        </div>

        <nav className="nav">
          {filteredDocs.map((d) => (
            <NavLink
              key={d.slug}
              to={d.slug}
              className={({ isActive }) =>
                isActive ? "navItem active" : "navItem"
              }
              end={d.slug === "/"}
              onClick={() => setMobileOpen(false)} // close on mobile nav
            >
              {d.title}
            </NavLink>
          ))}

          {filteredDocs.length === 0 && (
            <div className="noResult">No pages found</div>
          )}
        </nav>

        <div className="sidebarFooter">
          <button
            className="themeToggle"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            aria-label="Toggle theme"
          >
            <span className={theme === "light" ? "icon active" : "icon"}>☀️</span>
            <span className="toggleTrack">
              <span
                className={
                  theme === "light" ? "toggleKnob right" : "toggleKnob"
                }
              />
            </span>
            <span className={theme === "dark" ? "icon active" : "icon"}>🌙</span>
          </button>
        </div>
      </aside>
    </>
  );
}
