// app/collections/manuscripts/page.tsx
import { artifacts, categories } from "../data";
import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Manuscripts Collection | Somaliland National Museum",
  description: "Discover Islamic manuscripts, religious texts, and historical documents from Somaliland.",
};

export default function ManuscriptsPage() {
  const category = categories.find((c) => c.slug === "manuscripts");
  if (!category) {
    return <div className="p-8 text-center text-red-600">Category not found</div>;
  }

  const initialArtifacts = artifacts.filter((a) => a.category === "manuscripts");

  return (
    <CategoryPageClient
      categoryName={category.name}
      categoryDescription={category.description}
      initialArtifacts={initialArtifacts}
    />
  );
}