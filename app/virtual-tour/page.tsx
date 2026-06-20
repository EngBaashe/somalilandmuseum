// app/virtual-tour/page.tsx
import { Metadata } from "next";
import LazyVirtualTour from "./LazyVirtualTour";

export const metadata: Metadata = {
  title: "Virtual Tour | Somaliland National Museum",
  description:
    "Experience the rich heritage of Somaliland from anywhere. Explore our galleries, artifacts, and 360° views in this immersive virtual tour.",
};

export default function VirtualTourPage() {
  return <LazyVirtualTour />;
}