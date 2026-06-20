// app/visit/hours/page.tsx
import { Metadata } from "next";
import { hoursData, specialHours } from "./data";
import HoursClient from "@/app/visit/hours/HoursClient";

export const metadata: Metadata = {
  title: "Opening Hours | Somaliland National Museum",
  description: "Plan your visit with our opening hours. Find the best time to explore the museum.",
};

export default function HoursPage() {
  return <HoursClient hoursData={hoursData} specialHours={specialHours} />;
}