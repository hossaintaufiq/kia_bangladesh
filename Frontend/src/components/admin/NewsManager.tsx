"use client";

import RecordManager from "./RecordManager";
import { PageTitle } from "./ui";

const today = () => new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

const FIELDS = [
  { name: "title", label: "Title", wide: true },
  { name: "slug", label: "Page address" },
  { name: "category", label: "Category", type: "select", options: ["Bangladesh", "Safety & Tech", "Ownership Guides", "Global"] },
  { name: "dateLabel", label: "Date" },
  { name: "status", label: "Status", type: "select", options: ["published", "draft"] },
  { name: "sortOrder", label: "Position", type: "number" },
  { name: "featured", label: "Featured", type: "checkbox" },
  { name: "image", label: "Cover image", type: "media", wide: true },
  { name: "excerpt", label: "Excerpt", type: "textarea", wide: true },
  { name: "body", label: "Story", type: "paragraphs", wide: true },
] as const;

export default function NewsManager() {
  return (
    <div className="space-y-4">
      <PageTitle title="Newsroom" intro="Announcements, ownership guides and stories." />
      <RecordManager
        path="/news"
        noun="article"
        fields={FIELDS}
        slugSource="title"
        blank={{
          title: "",
          slug: "",
          category: "Bangladesh",
          dateLabel: today(),
          status: "draft",
          featured: false,
          image: "/vehicles/seltos/images/hero.webp",
          excerpt: "",
          body: [""],
        }}
        title={(a) => String(a.title)}
        subtitle={(a) => `${a.category} · ${a.dateLabel} · ${a.status}`}
      />
    </div>
  );
}
