"use client";

import { useRef } from "react";
import { useOnScreen } from "@/app/hooks/useOnScreen"; // we'll create this hook if not exists

export default function WelcomeSection() {
  const welcomeRef = useRef<HTMLElement>(null);
  const welcomeVisible = useOnScreen(welcomeRef);

  return (
    <section
      ref={welcomeRef}
      className="relative py-16 md:py-24 bg-white overflow-hidden"
    >
      <div className="container-custom">
        <div
          className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${
            welcomeVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Left: Text Content */}
          <div>
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 bg-gray-100 rounded-full">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Welcome
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-green-800 leading-tight mb-4">
              A Home for Somaliland Memory
            </h2>

            <div className="w-16 h-1 bg-red-500 rounded-full mb-6" />

            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Located in Hargeisa, our museum safeguards archaeological finds, nomadic tools,
              textiles, manuscripts, and civic records that tell the story of Somaliland across
              generations.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              Whether you are a researcher, student, or first-time visitor, each gallery is
              curated to connect people with the land, communities, and creativity that shaped
              Somaliland.
            </p>
          </div>

          {/* Right: Museum Image */}
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/museumwelcomeimg.jpg"
              alt="Welcome to Somaliland National Museum"
              className="w-full h-64 md:h-96 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}