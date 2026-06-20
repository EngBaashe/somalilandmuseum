// app/museum/about/page.tsx
import { Metadata } from "next";
import AboutClient from "@/app/museum/about/AboutClient";

export const metadata: Metadata = {
  title: "About the Museum | Somaliland National Museum",
  description:
    "Learn about the Somaliland National Museum – our mission, history, collections, and commitment to preserving Somaliland's cultural heritage.",
};

// Static hero data (moved from client component)
const heroImages = [
  {
    url: "https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/Somaliland_National_Museum.jpg",
    position: "center",
  },
  {
    url: "https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/museumTeam.jpg",
    position: "center 30%",
  },
];

export default function AboutPage() {
  return <AboutClient heroImages={heroImages} />;
}