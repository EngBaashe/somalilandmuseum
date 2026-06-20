"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useLanguage } from "@/app/components/LanguageProvider";

interface HeroSliderProps {
  images: string[];
}

export default function HeroSlider({ images }: HeroSliderProps) {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const slideInterval = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    if (isAutoPlaying) {
      slideInterval.current = setInterval(nextSlide, 5000);
    }
    return () => {
      if (slideInterval.current) clearInterval(slideInterval.current);
    };
  }, [isAutoPlaying, nextSlide]);

  const pauseAutoPlay = () => setIsAutoPlaying(false);
  const resumeAutoPlay = () => setIsAutoPlaying(true);

  // If no images, show a fallback
  if (!images || images.length === 0) {
    return <div className="h-[85vh] bg-gray-300 flex items-center justify-center">No images</div>;
  }

  return (
    <section
      className="relative h-[85vh] min-h-[600px] overflow-hidden group"
      onMouseEnter={pauseAutoPlay}
      onMouseLeave={resumeAutoPlay}
    >
      {/* Background Image with Scale */}
      <div
        className="absolute inset-0 transition-transform duration-[8000ms] ease-out"
        style={{
          backgroundImage: `url(${images[currentSlide]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: "scale(1.05)",
        }}
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center transition-all hover:bg-black/60 hover:scale-110"
        aria-label="Previous slide"
      >
        <FiChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center transition-all hover:bg-black/60 hover:scale-110"
        aria-label="Next slide"
      >
        <FiChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setCurrentSlide(idx);
              pauseAutoPlay();
              setTimeout(resumeAutoPlay, 5000);
            }}
            className={`transition-all duration-500 rounded-full ${
              idx === currentSlide
                ? "w-8 h-2 bg-white shadow-lg"
                : "w-2 h-2 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div
        className="absolute bottom-0 left-0 z-30 h-1 bg-white/50 transition-all duration-[5000ms] linear"
        style={{ width: isAutoPlaying ? "100%" : "0%" }}
      />

      {/* Content */}
      <div className="relative z-20 flex h-full items-center justify-center text-center">
        <div className="container-custom px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-white/30" />
                <div className="relative rounded-full bg-white/20 p-4 backdrop-blur-md">
                  <span className="text-6xl text-white drop-shadow-lg">★</span>
                </div>
              </div>
            </div>

            <h1 className="mb-4 text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight drop-shadow-2xl">
              <span className="text-green-600">Preserving</span>{" "}
              <span className="text-white">Somaliland's</span>{" "}
              <span className="text-red-500">Heritage</span>
            </h1>
            <div className="mx-auto my-6 h-0.5 w-24 bg-white/60 rounded-full" />

            <p className="mb-8 text-base sm:text-lg text-white/90 md:text-xl lg:text-2xl max-w-2xl mx-auto font-light leading-relaxed drop-shadow px-4">
              {t("hero.subtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 sm:px-0">
              <Link
                href="/visit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-white text-green rounded-full font-semibold transition-all hover:bg-gray-100 hover:scale-105 hover:shadow-2xl"
              >
                {t("hero.cta")} <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/collections"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 border-2 border-white text-white rounded-full font-semibold backdrop-blur-sm transition-all hover:bg-white/10 hover:scale-105 hover:shadow-xl"
              >
                Explore Collections
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/80 text-xs tracking-wider uppercase">Scroll</span>
        <div className="w-5 h-8 border-2 border-white/80 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white rounded-full mt-1 animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}