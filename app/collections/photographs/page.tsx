import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Photographs Collection | Somaliland National Museum",
  description: "Historical photographs documenting Somali life from the late 19th century onward.",
};

export default function PhotographsPage() {
  return <CategoryPageClient categorySlug="photographs" />;
}