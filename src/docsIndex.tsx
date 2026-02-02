export type DocRoute = {
  slug: string;
  title: string;
  file: string; // path for dynamic import
};

export const DOCS: DocRoute[] = [
  { slug: "/", title: "Overview", file: "./docs/overview.md" },
  { slug: "/hosted-experience", title: "Hosted Experience", file: "./docs/hosted-experience.md" },
  { slug: "/integration-overview", title: "Integration Overview", file: "./docs/integration-overview.md" },
  { slug: "/backend", title: "Backend", file: "./docs/backend.md" },
  { slug: "/frontend", title: "Frontend", file: "./docs/frontend.md" },
  { slug: "/request-response-model", title: "Request-Response Model", file: "./docs/request-response-model.md" },
  { slug: "/troubleshooting", title: "Troubleshooting", file: "./docs/troubleshooting.md" },
  { slug: "/faq", title: "FAQ", file: "./docs/faq.md" },
];

export function titleForSlug(pathname: string) {
  const found = DOCS.find(d => d.slug === pathname);
  return found?.title ?? "PFM Docs";
}
