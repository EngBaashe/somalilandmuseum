// app/page.tsx
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiCalendar,
  FiArrowRight,
  FiMapPin,
  FiVideo,
  FiUsers,
  FiAward,
  FiClock,
  FiChevronLeft,
  FiChevronRight,
  FiMail,
} from "react-icons/fi";
import { useLanguage } from "./components/LanguageProvider";
import ArtifactCard from "./components/ArtifactCard";

const heroImages = [
  "https://picsum.photos/id/104/1920/1080",
  "https://picsum.photos/id/20/1920/1080",
  "https://picsum.photos/id/119/1920/1080",
  "https://picsum.photos/id/96/1920/1080",
  "https://picsum.photos/id/84/1920/1080",
];

const featuredArtifacts = [
  {
    id: "ancient-rock-art",
    name: "Ancient Rock Art",
    category: "Archaeology",
    image: "https://picsum.photos/id/104/400/300",
    description:
      "Prehistoric rock paintings from the Laas Geel caves dating back over 5,000 years.",
    era: "Neolithic",
  },
  {
    id: "traditional-jewelry",
    name: "Traditional Jewelry",
    category: "Ethnography",
    image: "https://picsum.photos/id/20/400/300",
    description:
      "Ornate silver and gemstone pieces worn by nomadic women for ceremonies.",
    era: "19th Century",
  },
  {
    id: "bronze-age-tools",
    name: "Bronze Age Tools",
    category: "Archaeology",
    image: "https://picsum.photos/id/119/400/300",
    description:
      "Ancient tools and weapons from early settlements in the Horn of Africa.",
    era: "Bronze Age",
  },
];

const newsItems = [
  {
    id: 1,
    title: "New Exhibition: 'Nomadic Heritage' Opening Soon",
    date: "March 15, 2025",
    excerpt:
      "Explore the rich traditions of Somaliland's nomadic communities through rare artifacts and interactive displays.",
  },
  {
    id: 2,
    title: "Museum Receives International Recognition",
    date: "March 1, 2025",
    excerpt:
      "The Somaliland National Museum has been awarded a grant from the International Council of Museums for preservation efforts.",
  },
];

const stats = [
  { icon: FiAward, value: 5000, label: "Years of History", suffix: "+" },
  { icon: FiUsers, value: 25000, label: "Annual Visitors", suffix: "+" },
  { icon: FiClock, value: 1200, label: "Artifacts on Display", suffix: "" },
];

// Counter animation hook
const useCounter = (target: number, duration = 2000) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
};

// Intersection Observer hook
const useOnScreen = (ref: React.RefObject<HTMLElement | null>) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return isIntersecting;
};

export default function Home() {
  const { t } = useLanguage();
  const statsRef = useRef<HTMLElement>(null);
  const featuredRef = useRef<HTMLElement>(null);
  const virtualRef = useRef<HTMLElement>(null);
  const statsVisible = useOnScreen(statsRef);
  const featuredVisible = useOnScreen(featuredRef);
  const virtualVisible = useOnScreen(virtualRef);
  const [animatedStats, setAnimatedStats] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const slideInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (statsVisible && !animatedStats) setAnimatedStats(true);
  }, [statsVisible, animatedStats]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  }, []);
  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length,
    );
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

  const yearsCount = useCounter(animatedStats ? 5000 : 0, 2000);
  const visitorsCount = useCounter(animatedStats ? 25000 : 0, 2000);
  const artifactsCount = useCounter(animatedStats ? 1200 : 0, 1500);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Slider - Cinematic, Modern, Museum Brand */}
      <section
        className="relative h-[85vh] min-h-[600px] overflow-hidden group"
        onMouseEnter={pauseAutoPlay}
        onMouseLeave={resumeAutoPlay}
      >
        {/* Background Image with Scale on Slide Change */}
        <div
          className="absolute inset-0 transition-transform duration-[8000ms] ease-out"
          style={{
            backgroundImage: `url(${heroImages[currentSlide]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: "scale(1.05)",
            transition: "transform 8s ease-out",
          }}
        />
        {/* Multiple Gradient Overlays for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

        {/* Star Pattern Overlay for Texture */}
        <div className="absolute inset-0 star-pattern opacity-10 pointer-events-none" />

        {/* Slide Navigation Buttons - Modern Minimal */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-300 hover:bg-black/60 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white"
          aria-label="Previous slide"
        >
          <FiChevronLeft size={24} className="md:w-6 md:h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-300 hover:bg-black/60 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white"
          aria-label="Next slide"
        >
          <FiChevronRight size={24} className="md:w-6 md:h-6" />
        </button>

        {/* Slide Indicators - Elegant Dots with Progress */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {heroImages.map((_, idx) => (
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

        {/* Animated Progress Bar */}
        <div
          className="absolute bottom-0 left-0 z-30 h-1 bg-white/50 transition-all duration-[5000ms] linear"
          style={{ width: isAutoPlaying ? "100%" : "0%" }}
        />

        {/* Main Hero Content */}
        <div className="relative z-20 flex h-full items-center justify-center text-center">
          <div className="container-custom px-4">
            <div className="mx-auto max-w-4xl">
              {/* Cultural Star Motif */}
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 animate-ping rounded-full bg-white/30" />
                  <div className="relative rounded-full bg-white/20 p-4 backdrop-blur-md">
                    <span className="text-6xl text-white drop-shadow-lg">
                      ★
                    </span>
                  </div>
                </div>
              </div>

              {/* Colored Title - "Preserving Somaliland's Heritage" */}
              <h1 className="mb-4 text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight drop-shadow-2xl">
                <span className="text-green-600">Preserving</span>{" "}
                <span className="text-white">Somaliland's</span>{" "}
                <span className="text-red-500">Heritage</span>
              </h1>
              <div className="mx-auto my-6 h-0.5 w-24 bg-white/60 rounded-full" />

              {/* Subtitle - from translation */}
              <p className="mb-8 text-base sm:text-lg text-white/90 md:text-xl lg:text-2xl max-w-2xl mx-auto font-light leading-relaxed drop-shadow px-4">
                {t("hero.subtitle")}
              </p>

              {/* CTA Buttons - full width on mobile, inline on desktop */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 sm:px-0">
                <Link
                  href="/visit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-white text-green rounded-full font-semibold transition-all duration-300 hover:bg-gray-100 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-white"
                >
                  {t("hero.cta")}{" "}
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/collections"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 border-2 border-white text-white rounded-full font-semibold backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white"
                >
                  Explore Collections
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/80 text-xs tracking-wider uppercase">
            Scroll
          </span>
          <div className="w-5 h-8 border-2 border-white/80 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-1 animate-scroll-down" />
          </div>
        </div>
      </section>

      {/* Welcome Section - Enhanced with Star Motif & Animation */}
      <section className="relative py-16 md:py-24 bg-white overflow-hidden">
        {/* Subtle star pattern background */}
        <div className="absolute inset-0 star-pattern opacity-5 pointer-events-none" />

        <div className="container-custom relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            {/* Welcome Badge with Star Icon */}
            <div className="inline-flex items-center gap-2 mb-4 px-5 py-2 bg-red/10 rounded-full shadow-sm animate-float">
              <span className="text-red text-sm">★</span>
              <span className="text-red text-sm font-semibold tracking-wide">
                Soo Dhawoow | Welcome
              </span>
              <span className="text-red text-sm">★</span>
            </div>

            {/* Main Heading */}
            <h2 className="mb-4 text-3xl md:text-4xl lg:text-5xl font-bold text-green leading-tight">
              {t("welcome.title")}
            </h2>

            {/* Decorative Line with Center Star */}
            <div className="flex items-center justify-center gap-3 mx-auto mb-8">
              <div className="h-0.5 w-12 bg-red rounded-full" />
              <span className="text-red text-xl">★</span>
              <div className="h-0.5 w-12 bg-red rounded-full" />
            </div>

            {/* Description */}
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
              {t("welcome.text")}
            </p>

            {/* Optional: Small underline accent at the bottom */}
            <div className="mt-8 flex justify-center">
              <div className="w-16 h-1 bg-green/30 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      {/* <section
        className="py-16 bg-gradient-to-br from-green/5 to-green/10"
        ref={statsRef}
      >
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              const count =
                idx === 0
                  ? yearsCount
                  : idx === 1
                    ? visitorsCount
                    : artifactsCount;
              return (
                <div
                  key={idx}
                  className="p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
                >
                  <Icon className="text-5xl text-red mx-auto mb-3" />
                  <div className="text-4xl md:text-5xl font-bold text-green">
                    {count.toLocaleString()}
                    {stat.suffix}
                  </div>
                  <p className="text-gray-600 mt-2 font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* Featured Artifacts */}
      <section className="py-16 md:py-24 bg-gray-50" ref={featuredRef}>
        <div className="container-custom">
          <div
            className={`text-center mb-12 transition-all duration-700 ${featuredVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-green mb-3">
              {t("featured.title")}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover some of the most significant pieces from our collection
            </p>
            <div className="mx-auto mt-4 h-1 w-20 bg-red" />
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredArtifacts.map((artifact) => (
              <ArtifactCard key={artifact.id} {...artifact} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/collections" className="btn-primary inline-flex">
              {t("featured.viewAll")} <FiArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Virtual Tour Preview */}
      <section className="py-16 md:py-28 bg-white" ref={virtualRef}>
        <div className="container-custom">
          <div
            className={`grid gap-16 lg:grid-cols-2 items-center transition-all duration-700 ${
              virtualVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {/* Left: Text Content */}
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

              {/* Feature list */}
              <ul className="space-y-4 mb-8">
                {[
                  {
                    icon: FiMapPin,
                    text: "High-resolution 360° gallery views",
                  },
                  {
                    icon: FiVideo,
                    text: "Audio guides available in 3 languages",
                  },
                  {
                    icon: FiAward,
                    text: "Interactive hotspots with expert insights",
                  },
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

            {/* Right: Image with play button */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
              {/* Aspect ratio container */}
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://picsum.photos/id/20/800/600"
                  alt="Museum gallery virtual tour preview"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-all duration-300 group-hover:from-black/70" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Pulse ring */}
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
                  <p className="text-white/70 text-sm">
                    Click to begin the experience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
{/* News & Visit CTA - with scrollable news */}
<section className="py-16 md:py-24 bg-gray-50">
  <div className="container-custom">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-800 mb-3">
        Stay Connected
      </h2>
      <div className="w-20 h-1 bg-red-500 mx-auto rounded-full" />
    </div>

    <div className="grid gap-8 lg:grid-cols-2">
      {/* News Card - Scrollable */}
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col border border-gray-100">
        <div className="bg-green-800 px-6 py-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <FiCalendar className="text-white text-lg" />
          </div>
          <h2 className="text-xl font-serif font-bold text-white">
            Latest News
          </h2>
        </div>

        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto max-h-[500px] custom-scrollbar">
          <div className="p-6 md:p-8 space-y-5">
            {[
              {
                id: 1,
                date: "15 Mar 2025",
                title: "New Exhibition: Ancient Rock Art of Laas Geel",
                excerpt: "Discover the newly restored gallery showcasing prehistoric paintings dating back 5,000 years."
              },
              {
                id: 2,
                date: "1 Mar 2025",
                title: "International Museum Day Celebration",
                excerpt: "Join us for free entry, guided tours, and cultural performances on May 18th."
              },
              {
                id: 3,
                date: "20 Feb 2025",
                title: "Museum Receives International Conservation Grant",
                excerpt: "Funds will support preservation of rare manuscripts and textiles."
              }
            ].map((item, idx) => (
              <div key={item.id} className={`pb-5 ${idx !== 2 ? "border-b border-gray-100" : ""}`}>
                <div className="inline-flex items-center gap-1.5 mb-2 px-3 py-1 bg-red-50 rounded-full">
                  <FiCalendar className="text-red-500 text-xs" />
                  <span className="text-red-600 text-xs font-semibold">{item.date}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 leading-snug mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">
                  {item.excerpt}
                </p>
                <Link
                  href="/news"
                  className="inline-flex items-center gap-1 text-green-700 font-semibold text-sm hover:gap-2 transition-all"
                >
                  Read more <FiArrowRight className="text-xs" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 pt-0 border-t border-gray-100 bg-white">
          <Link
            href="/news"
            className="btn-primary text-sm inline-flex items-center justify-center gap-2 w-full py-3 rounded-full"
          >
            All News <FiArrowRight />
          </Link>
        </div>
      </div>

      {/* Visit CTA Card (unchanged, same as previous improved version) */}
      <div className="relative rounded-2xl bg-gradient-to-br from-green-800 to-green-900 text-white shadow-lg overflow-hidden flex flex-col">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M12 2L15 9H22L16 14L19 21L12 16.5L5 21L8 14L2 9H9L12 2Z'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "1.5rem",
          }}
        />

        <div className="relative z-10 p-8 md:p-10 flex flex-col flex-1">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-white/15 rounded-full">
              <FiMapPin className="text-white/80 text-sm" />
              <span className="text-white/90 text-sm font-medium">Main Road, Hargeisa</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3 leading-tight">
              Plan Your Visit Today
            </h2>
            <p className="text-white/80 leading-relaxed">
              Experience the rich history and culture of Somaliland firsthand. We look forward to welcoming you.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <p className="font-semibold flex items-center gap-2 mb-2 text-sm uppercase tracking-wide text-white/70">
                <FiClock className="text-white" /> Hours
              </p>
              <p className="text-sm leading-relaxed">
                Tue–Sat: 9am–5pm<br />
                Sun: 12pm–5pm<br />
                <span className="text-white/50">Mon: Closed</span>
              </p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <p className="font-semibold flex items-center gap-2 mb-2 text-sm uppercase tracking-wide text-white/70">
                <FiMapPin className="text-white" /> Find Us
              </p>
              <p className="text-sm leading-relaxed">
                Main Road<br />
                Hargeisa<br />
                <span className="text-white/50">Somaliland</span>
              </p>
            </div>
          </div>

          <ul className="mb-8 space-y-2.5 flex-1">
            {[
              "Guided tours available daily (10am, 12pm, 2pm)",
              "Special rates for students & groups (10+ people)",
              "Fully accessible facilities (wheelchair friendly)",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-white/90">{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/visit"
              className="flex-1 text-center bg-white text-green-800 font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-[1.02] shadow-md"
            >
              Plan Your Visit
            </Link>
            <Link
              href="/visit/location"
              className="flex-1 text-center border border-white/50 text-white font-semibold py-3 px-6 rounded-full hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              <FiMapPin className="text-sm" /> Get Directions
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Video Background Section */}
      <section className="relative h-[75vh] min-h-[600px] overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        >
          <source src="/videos/museum.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Decorative Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/50" />

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="container-custom">
            <div className="max-w-2xl">
              {/* Small Label */}
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6">
                <FiVideo className="text-red" />
                <span className="text-sm text-white tracking-wide uppercase">
                  Museum Experience
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                <span className="text-green">Discover</span>{" "}
                <span className="text-white">the Soul of</span>{" "}
                <span className="text-red">Somaliland</span>
              </h2>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-8">
                Step inside a journey through ancient civilizations, nomadic
                traditions, priceless artifacts, and the living history of
                Somaliland.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/visit"
                  className="bg-red hover:bg-red/80 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-xl inline-flex items-center justify-center"
                >
                  Visit The Museum
                  <FiArrowRight className="ml-2" />
                </Link>

                <Link
                  href="/virtual-tour"
                  className="border border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 inline-flex items-center justify-center"
                >
                  Watch Virtual Tour
                </Link>
              </div>

              {/* Bottom Note */}
              <div className="mt-8 flex items-center gap-2 text-white/70 text-sm">
                <FiMapPin />
                <span>National Museum • Hargeisa • Somaliland</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      {/* <section className="py-16 bg-gradient-to-br from-gray-900 to-black text-white">
        <div className="container-custom text-center">
          <div className="max-w-2xl mx-auto">
            <FiMail className="text-5xl text-red mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Subscribe to Our Newsletter</h2>
            <p className="text-gray-300 mb-8">Get the latest updates on exhibitions, events, and museum news delivered to your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" className="flex-1 px-5 py-3 rounded-full bg-white text-gray-800 placeholder-gray-500 border-0 focus:outline-none focus:ring-2 focus:ring-red shadow-md" required />
              <button type="submit" className="bg-red hover:bg-red/80 text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-lg">Subscribe</button>
            </form>
          </div>
        </div>
      </section> */}
    </div>
  );
}
