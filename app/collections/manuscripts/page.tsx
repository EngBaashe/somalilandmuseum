import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Manuscripts Collection | Somaliland National Museum",
  description: "Discover Islamic manuscripts, religious texts, and historical documents from Somaliland.",
};

export default function ManuscriptsPage() {
  return <CategoryPageClient categorySlug="manuscripts" />;
}