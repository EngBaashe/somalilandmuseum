// app/collections/photographs/page.tsx
import { artifacts, categories } from "../data";
import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Photographs Collection | Somaliland National Museum",
  description: "Historical photographs documenting Somali life from the late 19th century onward.",
};

export default function PhotographsPage() {
  const category = categories.find((c) => c.slug === "photographs");
  if (!category) {
    return <div className="p-8 text-center text-red-600">Category not found</div>;
  }

  const initialArtifacts = artifacts.filter((a) => a.category === "photographs");

  return (
    <CategoryPageClient
      categoryName={category.name}
      categoryDescription={category.description}
      initialArtifacts={initialArtifacts}
    />
  );
}