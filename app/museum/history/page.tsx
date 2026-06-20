// app/museum/history/page.tsx
import { Metadata } from "next";
import HistoryClient from "@/app/museum/history/HistoryClient";

export const metadata: Metadata = {
  title: "History | Somaliland National Museum",
  description:
    "Discover the history of the Somaliland National Museum – from its foundation in 2019 to its grand inauguration in 2024.",
};

// Static data moved here from the client component
const milestones = [
  {
    year: "2019",
    title: "Foundation Laid",
    description:
      "On October 26, 2019, President Muse Bihi Abdi laid the foundation stone for the new National Museum of Somaliland, marking the beginning of a major project to create a world-class cultural institution.",
  },
  {
    year: "2024",
    title: "Grand Inauguration",
    description:
      "After several years of construction, the National Museum of Somaliland was officially inaugurated by President Muse Bihi Abdi on July 29, 2024. The museum stands as a symbol of national pride and a guardian of Somaliland's rich heritage.",
  },
];

const facts = [
  { value: "2019", label: "Construction Started" },
  { value: "2024", label: "Inaugurated" },
  { value: "26 June Street", label: "Location in Hargeisa" },
  { value: "National", label: "Institution Type" },
];

export default function HistoryPage() {
  return <HistoryClient milestones={milestones} facts={facts} />;
}