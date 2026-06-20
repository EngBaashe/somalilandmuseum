// app/virtual-tour/LazyVirtualTour.tsx
"use client";

import dynamic from "next/dynamic";

export default dynamic(() => import("./ClientVirtualTour"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="mt-4 text-green-700">Loading virtual tour...</p>
      </div>
    </div>
  ),
});