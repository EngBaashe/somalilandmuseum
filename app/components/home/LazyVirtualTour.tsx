// app/components/home/LazyVirtualTour.tsx
"use client";

import dynamic from "next/dynamic";

const VirtualTourPreview = dynamic(
  () => import("./VirtualTourPreview"),
  {
    ssr: false,
    loading: () => (
      <p className="text-center py-10">Loading virtual tour…</p>
    ),
  }
);

export default function LazyVirtualTour() {
  return <VirtualTourPreview />;
}