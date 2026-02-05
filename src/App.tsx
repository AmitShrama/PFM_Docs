import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import DocPage from "./components/DocPage";
import { DOCS, titleForSlug } from "./docsIndex";

function Layout({
  theme,
  setTheme,
}: {
  theme: "dark" | "light";
  setTheme: React.Dispatch<React.SetStateAction<"dark" | "light">>;
}) {
  const loc = useLocation();
  const route = DOCS.find((d) => d.slug === loc.pathname) ?? DOCS[0];

  // ✅ mobile sidebar state
  const [mobileOpen, setMobileOpen] = useState(false);

  // ✅ Set page title (only title here)
  useEffect(() => {
    document.title = `${titleForSlug(loc.pathname)} — PFM Docs`;
  }, [loc.pathname]);

  return (
    <>
      {/* ✅ TOPBAR (visible on mobile only via CSS) */}
      <header className="topbar">
        <button
          className="iconBtn mobileOnly"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          ☰
        </button>

        <div className="topbarTitle">{titleForSlug(loc.pathname)}</div>
      </header>

      <div className="app">
        <Sidebar
          theme={theme}
          setTheme={setTheme}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        <main className="main">
          <DocPage file={route.file} />
        </main>
      </div>
    </>
  );
}

export default function App() {
  // 🌗 GLOBAL THEME STATE
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("pfm-theme");
    return saved === "light" ? "light" : "dark";
  });

  // ✅ Apply theme to entire page (ONLY HERE)
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("pfm-theme", theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        {DOCS.map((d) => (
          <Route
            key={d.slug}
            path={d.slug}
            element={<Layout theme={theme} setTheme={setTheme} />}
          />
        ))}
        <Route path="*" element={<Layout theme={theme} setTheme={setTheme} />} />
      </Routes>
    </BrowserRouter>
  );
}
