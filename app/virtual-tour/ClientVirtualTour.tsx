// app/virtual-tour/ClientVirtualTour.tsx
"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  FiMapPin,
  FiHeadphones,
  FiMaximize2,
  FiInfo,
  FiChevronRight,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { FaPlayCircle, FaVolumeUp, FaCompass } from "react-icons/fa";
import { rooms, artifacts } from "./data";
import type { Artifact as ArtifactType } from "./types";

// ---------- Helper Components ----------
const AudioButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="absolute bottom-3 right-3 bg-amber-500/90 text-white p-2 rounded-full backdrop-blur-sm cursor-not-allowed opacity-80"
        disabled
        aria-label="Audio guide coming soon"
      >
        <FiHeadphones size={18} />
      </button>
      {showTooltip && (
        <div className="absolute bottom-12 right-0 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
          Audio guide coming soon
        </div>
      )}
    </div>
  );
};

const ArtifactCard = ({ artifact }: { artifact: ArtifactType }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="group bg-white rounded-xl shadow-md overflow-hidden border border-green-100/60 h-full flex flex-col"
    >
      <div className="relative h-48 w-full bg-green-50">
        {!imgError ? (
          <Image
            src={artifact.image}
            alt={artifact.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-3xl text-amber-500">
            📜
          </div>
        )}
        <button
          type="button"
          onClick={() => setShowDetails(true)}
          className="absolute top-2 right-2 bg-black/50 p-1.5 rounded-full text-white backdrop-blur-sm hover:bg-amber-500 transition z-10"
          aria-label="View details"
        >
          <FiInfo size={16} />
        </button>
      </div>
      <div className="p-4 flex-1">
        <h4 className="font-bold text-green-800">{artifact.name}</h4>
        <p className="text-xs text-green-600/70 mt-1">{artifact.year}</p>
        <div className="mt-2 flex items-center gap-1 text-amber-600 text-xs font-semibold">
          <FiMapPin size={12} /> Gallery highlight
        </div>
      </div>

      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
            onClick={() => setShowDetails(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white max-w-md w-full rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 w-full">
                <Image
                  src={artifact.image}
                  alt={artifact.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-green-800">
                  {artifact.name}
                </h3>
                <p className="text-sm text-amber-600 mb-3">{artifact.year}</p>
                <p className="text-green-700/80">{artifact.description}</p>
                <button
                  type="button"
                  onClick={() => setShowDetails(false)}
                  className="mt-4 px-4 py-2 bg-green-800 text-white rounded-full w-full hover:bg-green-700 transition"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ---------- Main Client Component ----------
export default function ClientVirtualTour() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.3]);

  // Memoize rooms and artifacts (they're static, but good practice)
  const memoizedRooms = useMemo(() => rooms, []);
  const memoizedArtifacts = useMemo(() => artifacts, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  // Close sidebar on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Hero background image – using your image from R2 bucket
  const heroImage =
    "https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/hoygataariikhdasln.jpg";
  const threeSixtyImage =
    "https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/hoygataariikhdasln.jpg";

  return (
    <div className="bg-white text-green-900 overflow-x-hidden">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <motion.div style={{ opacity: heroOpacity }} className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/70 via-green-800/40 to-transparent" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white drop-shadow-lg"
          >
            Virtual Museum Tour
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-4 text-lg md:text-xl text-amber-100/90"
          >
            Explore 5,000 years of Somaliland heritage from anywhere in the world.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8"
          >
            <button
              type="button"
              onClick={() => scrollToSection(memoizedRooms[0].id)}
              className="bg-amber-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-amber-600 transition transform hover:scale-105 inline-flex items-center gap-2"
            >
              Start Exploring <FaPlayCircle />
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Sticky Desktop Navigation */}
      <div className="sticky top-24 z-40 hidden lg:block w-20 right-4 ml-auto">
        <nav className="fixed top-1/2 transform -translate-y-1/2 right-6 bg-white/80 backdrop-blur-md rounded-full shadow-lg p-2 flex flex-col gap-3 border border-green-100/60">
          {memoizedRooms.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => scrollToSection(room.id)}
              className="w-10 h-10 rounded-full bg-green-50/60 hover:bg-amber-500 text-green-800 hover:text-white flex items-center justify-center transition group"
              title={room.name}
            >
              <FaCompass size={16} className="group-hover:rotate-45 transition-transform" />
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="lg:hidden fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="bg-green-800 text-white p-3 rounded-full shadow-xl hover:bg-green-700 transition"
          aria-label="Open navigation menu"
        >
          <FiMenu size={24} />
        </button>
      </div>

      {/* Mobile Slide-out Menu */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 20 }}
            className="fixed inset-y-0 right-0 w-64 bg-white shadow-2xl z-50 p-6 flex flex-col gap-4 border-l border-green-100/60"
          >
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="self-end text-green-800"
              aria-label="Close menu"
            >
              <FiX size={24} />
            </button>
            <h3 className="font-serif font-bold text-green-800 text-lg">Galleries</h3>
            {memoizedRooms.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  scrollToSection(room.id);
                }}
                className="text-left py-2 border-b border-green-100/40 hover:text-amber-600 transition"
              >
                {room.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery Cards */}
      <section className="py-20 md:py-28 bg-green-50/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-800">
              Explore the Galleries
            </h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto mt-3 rounded-full" />
            <p className="text-green-700/70 max-w-2xl mx-auto mt-4">
              Four immersive rooms, each telling a unique chapter of Somaliland's story.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {memoizedRooms.map((room) => (
              <motion.div
                key={room.id}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-green-100/60 h-full flex flex-col cursor-pointer"
                onClick={() => scrollToSection(room.id)}
                onKeyDown={(e) => e.key === "Enter" && scrollToSection(room.id)}
                role="button"
                tabIndex={0}
              >
                <div className="relative h-56 w-full bg-green-50">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <AudioButton />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-xl font-serif font-bold text-green-800 mb-1">
                    {room.name}
                  </h3>
                  <p className="text-sm text-green-700/70 flex-1">{room.description}</p>
                  <div className="mt-4 flex items-center text-amber-600 text-sm font-semibold group-hover:gap-2 transition-all">
                    Enter room{" "}
                    <FiChevronRight className="ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Room Sections */}
      {memoizedRooms.map((room) => (
        <section
          key={room.id}
          id={room.id}
          className="scroll-mt-20 py-16 md:py-24 bg-white even:bg-green-50/20"
        >
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-800 mb-4">
                  {room.name}
                </h2>
                <div className="w-16 h-0.5 bg-amber-500 mb-6" />
                <p className="text-green-700/80 text-lg leading-relaxed">
                  {room.longDescription}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection("artifacts")}
                    className="inline-flex items-center gap-2 bg-green-800 text-white px-6 py-3 rounded-full hover:bg-green-700 transition shadow-md"
                  >
                    See featured artifacts <FiChevronRight />
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 border border-green-800 text-green-800 px-6 py-3 rounded-full hover:bg-green-50 transition"
                  >
                    <FiMaximize2 /> Virtual tour
                  </button>
                </div>
              </div>
              <div className="order-1 lg:order-2 relative h-80 lg:h-96 rounded-xl overflow-hidden shadow-xl">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Featured Artifacts */}
      <section id="artifacts" className="py-20 bg-green-50/30 scroll-mt-20">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-800 text-center mb-12">
            Featured Artifacts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {memoizedArtifacts.map((artifact) => (
              <ArtifactCard key={artifact.id} artifact={artifact} />
            ))}
          </div>
        </div>
      </section>

      {/* 360° Experience */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-800 mb-4">
                360° Virtual Experience
              </h2>
              <div className="w-16 h-0.5 bg-amber-500 mb-6" />
              <p className="text-green-700/80 mb-6">
                Immerse yourself in the main hall. Click and drag to look around, or use VR mode for
                a deeper experience.
              </p>
              <button
                type="button"
                className="inline-flex items-center gap-2 bg-green-800 text-white px-6 py-3 rounded-full hover:bg-green-700 transition shadow-md"
              >
                <FiMaximize2 /> Launch 360° View
              </button>
            </div>
            <div className="flex-1 relative group cursor-pointer">
              <div className="relative h-80 w-full rounded-xl overflow-hidden shadow-xl">
                <Image
                  src={threeSixtyImage}
                  alt="360 preview of museum hall"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition">
                  <div className="bg-amber-500 text-white rounded-full p-4 shadow-lg">
                    <FiMaximize2 className="text-2xl" />
                  </div>
                </div>
              </div>
              <p className="text-center text-sm text-green-600/70 mt-2">
                Click to launch 360° tour (demo)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Audio Guide */}
      <section className="py-20 bg-green-800 text-white">
        <div className="container-custom text-center">
          <FaVolumeUp className="text-4xl text-amber-400 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Audio Guide</h2>
          <p className="max-w-2xl mx-auto mb-8 text-green-100/90">
            Listen to expert commentary as you walk through the museum. Available in English, Somali,
            and Arabic.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["English", "Soomaali", "العربية"].map((lang) => (
              <button
                key={lang}
                type="button"
                disabled
                className="bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full font-semibold flex items-center gap-2 opacity-70 cursor-not-allowed hover:bg-white/30 transition"
              >
                <FiHeadphones /> {lang} (coming soon)
              </button>
            ))}
          </div>
          <div className="mt-8 text-sm text-green-200/70">
            *Audio guide devices available at the information desk.
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="py-20 bg-amber-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Visit Us In Person</h2>
          <p className="max-w-2xl mx-auto mb-8 text-white/90">
            Nothing compares to seeing our collections face to face. Plan your trip to Hargeisa
            today.
          </p>
          <Link
            href="/visit"
            className="inline-block bg-white text-green-800 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-green-50 transition"
          >
            Plan Your Visit
          </Link>
        </div>
      </section>
    </div>
  );
}