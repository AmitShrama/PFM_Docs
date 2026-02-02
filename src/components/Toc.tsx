import { useEffect, useMemo, useState } from "react";

type TocItem = { id: string; text: string; level: number };

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
}

export default function Toc({ containerSelector = ".docContent" }: { containerSelector?: string }) {
  const [items, setItems] = useState<TocItem[]>([]);

  useEffect(() => {
    const el = document.querySelector(containerSelector);
    if (!el) return;

    const headings = Array.from(el.querySelectorAll("h2, h3")) as HTMLHeadingElement[];
    const next: TocItem[] = headings.map((h) => {
      if (!h.id) h.id = slugify(h.innerText);
      return { id: h.id, text: h.innerText, level: h.tagName === "H2" ? 2 : 3 };
    });
    setItems(next);
  }, [containerSelector]);

  const hasItems = useMemo(() => items.length > 0, [items]);

  if (!hasItems) return null;

  return (
    <aside className="toc">
      <div className="tocTitle">On this page</div>
      <div className="tocList">
        {items.map((it) => (
          <a
            key={it.id}
            href={`#${it.id}`}
            className={it.level === 2 ? "tocItem" : "tocItem tocItemSub"}
          >
            {it.text}
          </a>
        ))}
      </div>
    </aside>
  );
}
