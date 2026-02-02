import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import DocPage from "./components/DocPage";
import Toc from "./components/Toc";
import { DOCS, titleForSlug } from "./docsIndex";

function Layout() {
  const loc = useLocation();

  // Set title
  document.title = `${titleForSlug(loc.pathname)} — PFM Docs`;

  const route = DOCS.find((d) => d.slug === loc.pathname) ?? DOCS[0];

  return (
  <div className="app">
    <Sidebar />
    <main className="main">
      <DocPage file={route.file} />
    </main>
  </div>
);
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {DOCS.map((d) => (
          <Route key={d.slug} path={d.slug} element={<Layout />} />
        ))}
        {/* fallback */}
        <Route path="*" element={<Layout />} />
      </Routes>
    </BrowserRouter>
  );
}
