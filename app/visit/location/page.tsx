// app/visit/location/page.tsx
import { Metadata } from "next";
import { mapSrc, directions, landmarkNote } from "./data";
import LocationClient from "@/app/visit/location/LocationClient";

export const metadata: Metadata = {
  title: "Location & Directions | Somaliland National Museum",
  description:
    "Find our location in Hargeisa, Somaliland. Get directions by car, taxi, or public transport.",
};

export default function LocationPage() {
  return <LocationClient mapSrc={mapSrc} directions={directions} landmarkNote={landmarkNote} />;
}