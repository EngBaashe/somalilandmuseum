"use client";

import { useRef } from "react";
import Link from "next/link";
import { FiArrowRight, FiMapPin, FiVideo, FiAward } from "react-icons/fi";
import { useLanguage } from "@/app/components/LanguageProvider";

export default function VirtualTourPreview() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section className="py-16 md:py-28 bg-gray-50">
      <div className="container-custom">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 bg-red/10 rounded-full border border-red/20">
              <FiVideo className="text-red text-sm" />
              <span className="text-red text-sm font-semibold tracking-wide">
                Virtual Experience
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-green mb-4 leading-tight">
              Explore the Museum <br />
              <span className="text-red">From Anywhere</span>
            </h2>
            <div className="w-20 h-1 bg-red mb-6 rounded-full" />
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              Can't visit in person? Our immersive 360° virtual tour lets you
              discover artifacts up close, read detailed descriptions, and
              experience the museum as if you were standing right here in
              Hargeisa.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                { icon: FiMapPin, text: "High-resolution 360° gallery views" },
                { icon: FiVideo, text: "Audio guides available in 3 languages" },
                { icon: FiAward, text: "Interactive hotspots with expert insights" },
              ].map(({ icon: Icon, text }, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red/10 flex items-center justify-center">
                    <Icon className="text-red text-lg" />
                  </div>
                  <span className="text-gray-700 font-medium">{text}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/virtual-tour"
              className="btn-primary inline-flex items-center gap-2 px-8 py-3 rounded-full"
            >
              Start Virtual Tour <FiArrowRight />
            </Link>
          </div>

          {/* Right: Video */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
            <div className="relative aspect-[4/3]">
              <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              >
                <source
                  src="https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/museum.mp4"
                  type="video/mp4"
                />
              </video>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-all duration-300 group-hover:from-black/70" />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
                  <div className="relative w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl transform transition-transform duration-300 group-hover:scale-110">
                    <FiVideo className="text-red text-3xl ml-1" />
                  </div>
                </div>
              </div>

              {/* Bottom caption */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white font-semibold text-lg">
                  360° Immersive Gallery Walk
                </p>
                <p className="text-white/70 text-sm">Click to begin the experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}