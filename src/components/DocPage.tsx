import { useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = { file: string };

export default function DocPage({ file }: Props) {
  const [md, setMd] = useState<string>("");

  const importer = useMemo(() => {
    // Vite dynamic import map
    const modules = import.meta.glob("../docs/*.md", { as: "raw" });
    const key = file.replace("./docs/", "../docs/");
    const load = modules[key] as undefined | (() => Promise<string>);
    return load;
  }, [file]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const raw = importer ? await importer() : `# Not found\nMissing: ${file}`;
      if (mounted) setMd(raw);
    })();
    return () => {
      mounted = false;
    };
  }, [importer, file]);

  return (
    <div className="docContent">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{md}</ReactMarkdown>
    </div>
  );
}
