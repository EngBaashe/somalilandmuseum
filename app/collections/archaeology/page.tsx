import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Archaeology Collection | Somaliland National Museum",
  description: "Explore the archaeology collection of the Somaliland National Museum – from Laas Geel rock art to medieval cities.",
};

export default function ArchaeologyPage() {
  return <CategoryPageClient categorySlug="archaeology" />;
}