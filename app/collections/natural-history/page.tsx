// app/collections/natural-history/page.tsx
import { artifacts, categories } from "../data";
import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Natural History Collection | Somaliland National Museum",
  description: "Fossils, minerals, and specimens from Somaliland's unique ecosystems.",
};

export default function NaturalHistoryPage() {
  const category = categories.find((c) => c.slug === "natural-history");
  if (!category) {
    return <div className="p-8 text-center text-red-600">Category not found</div>;
  }

  const initialArtifacts = artifacts.filter((a) => a.category === "natural-history");

  return (
    <CategoryPageClient
      categoryName={category.name}
      categoryDescription={category.description}
      initialArtifacts={initialArtifacts}
    />
  );
}