import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Traditional Arts Collection | Somaliland National Museum",
  description: "Somali handicrafts, weaving, jewelry, and decorative arts.",
};

export default function TraditionalArtsPage() {
  return <CategoryPageClient categorySlug="traditional-arts" />;
}