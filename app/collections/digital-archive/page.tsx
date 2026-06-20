// app/collections/digital-archive/page.tsx
import { artifacts, categories } from "../data";
import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Digital Archive | Somaliland National Museum",
  description: "Born-digital materials, online exhibitions, and multimedia resources.",
};

export default function DigitalArchivePage() {
  const category = categories.find((c) => c.slug === "digital-archive");
  if (!category) {
    return <div className="p-8 text-center text-red-600">Category not found</div>;
  }

  const initialArtifacts = artifacts.filter((a) => a.category === "digital-archive");

  return (
    <CategoryPageClient
      categoryName={category.name}
      categoryDescription={category.description}
      initialArtifacts={initialArtifacts}
    />
  );
}