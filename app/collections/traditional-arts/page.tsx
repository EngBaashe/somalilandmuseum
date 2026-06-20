// app/collections/traditional-arts/page.tsx
import { artifacts, categories } from "../data";
import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Traditional Arts Collection | Somaliland National Museum",
  description: "Somali handicrafts, weaving, jewelry, and decorative arts.",
};

export default function TraditionalArtsPage() {
  const category = categories.find((c) => c.slug === "traditional-arts");
  if (!category) {
    return <div className="p-8 text-center text-red-600">Category not found</div>;
  }

  const initialArtifacts = artifacts.filter((a) => a.category === "traditional-arts");

  return (
    <CategoryPageClient
      categoryName={category.name}
      categoryDescription={category.description}
      initialArtifacts={initialArtifacts}
    />
  );
}