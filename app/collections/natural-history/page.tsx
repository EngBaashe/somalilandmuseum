import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Natural History Collection | Somaliland National Museum",
  description: "Fossils, minerals, and specimens from Somaliland's unique ecosystems.",
};

export default function NaturalHistoryPage() {
  return <CategoryPageClient categorySlug="natural-history" />;
}