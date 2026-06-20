// app/collections/page.tsx
import { artifacts, categories } from "./data";
import CollectionsClient from "@/app/collections/CollectionsClient";

export default function CollectionsPage() {
  // Optionally, you could add caching or revalidate here
  // For static data, we just import directly.
  return <CollectionsClient initialArtifacts={artifacts} categories={categories} />;
}