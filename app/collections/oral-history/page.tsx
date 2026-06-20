// app/collections/oral-history/page.tsx
import { oralHistoryRecordings } from "../data";
import OralHistoryClient from "@/app/collections/oral-history/OralHistoryClient";

export const metadata = {
  title: "Oral History Archive | Somaliland National Museum",
  description:
    "Listen to the voices of our elders – stories, poems, and testimonies that preserve Somaliland's living memory.",
};

export default function OralHistoryPage() {
  return <OralHistoryClient initialRecordings={oralHistoryRecordings} />;
}