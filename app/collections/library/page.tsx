// app/collections/library/page.tsx
import { publications } from "../data";
import LibraryClient from "@/app/collections/library/LibraryClient";

export const metadata = {
  title: "Library & Publications | Somaliland National Museum",
  description:
    "Explore our collection of academic works, museum catalogs, and digitized manuscripts.",
};

export default function LibraryPage() {
  return <LibraryClient initialPublications={publications} />;
}