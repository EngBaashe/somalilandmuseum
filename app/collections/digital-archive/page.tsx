import CategoryPageClient from "../CategoryPageClient";

export const metadata = {
  title: "Digital Archive | Somaliland National Museum",
  description: "Born-digital materials, online exhibitions, and multimedia resources.",
};

export default function DigitalArchivePage() {
  return <CategoryPageClient categorySlug="digital-archive" />;
}