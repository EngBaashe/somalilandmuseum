// app/collections/archaeology/page.tsx
import { artifacts, categories } from "../data";
import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Archaeology Collection | Somaliland National Museum",
  description:
    "Explore the archaeology collection of the Somaliland National Museum – from Laas Geel rock art to medieval cities.",
};

export default function ArchaeologyPage() {
  // 1. Find the category data
  const category = categories.find((c) => c.slug === "archaeology");
  if (!category) {
    return <div className="p-8 text-center text-red-600">Category not found</div>;
  }

  // 2. Filter artifacts for this category
  const initialArtifacts = artifacts.filter((a) => a.category === "archaeology");

  // 3. Pass everything to the client component
  return (
    <CategoryPageClient
      categoryName={category.name}
      categoryDescription={category.description}
      initialArtifacts={initialArtifacts}
    />
  );
}