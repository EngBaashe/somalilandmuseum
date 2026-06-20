// app/collections/CollectionsClient.tsx
"use client";

import React from "react"; // ✅ Fix: React is now defined
import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { FiSearch, FiFilter, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import {
  FaLandmark, FaBookOpen, FaCamera, FaMicrophone,
  FaPalette, FaLeaf, FaDatabase, FaArchive
} from "react-icons/fa";
import ArtifactCard from "../components/ArtifactCard";

const ITEMS_PER_PAGE = 6;

const categoryIcons: Record<string, React.ElementType> = {
  archaeology: FaLandmark,
  manuscripts: FaBookOpen,
  photographs: FaCamera,
  "oral-history": FaMicrophone,
  "traditional-arts": FaPalette,
  "natural-history": FaLeaf,
  library: FaDatabase,
  "digital-archive": FaArchive,
};

interface Artifact {
  slug: string;
  nameEn: string;
  category: string;
  image: string;
  description: string;
  era: string;
  nameAr?: string;
}

interface Category {
  name: string;
  slug: string;
  count: number;
}

interface CollectionsClientProps {
  initialArtifacts: Artifact[];
  categories: Category[];
}

export default function CollectionsClient({ initialArtifacts, categories }: CollectionsClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedEra, setSelectedEra] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const updateHeaderHeight = () => {
      setHeaderHeight(header.getBoundingClientRect().height);
    };
    updateHeaderHeight();
    const resizeObserver = new ResizeObserver(updateHeaderHeight);
    resizeObserver.observe(header);
    window.addEventListener("scroll", updateHeaderHeight);
    window.addEventListener("resize", updateHeaderHeight);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateHeaderHeight);
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, []);

  useEffect(() => {
    if (showMobileFilters) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [showMobileFilters]);

  const allCategories = ["All", ...categories.map((c) => c.name)];
  const eras = ["All", "Ancient", "Medieval", "Modern"];
  const languages = ["All", "Arabic", "Somali", "English"];

  const filteredArtifacts = useMemo(() => {
    return initialArtifacts.filter((artifact) => {
      const matchesSearch =
        artifact.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
        artifact.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || artifact.category === selectedCategory.toLowerCase();
      const matchesEra = selectedEra === "All" || artifact.era === selectedEra;
      const matchesLanguage =
        selectedLanguage === "All" || (artifact.nameAr && selectedLanguage === "Arabic") || false;
      return matchesSearch && matchesCategory && matchesEra && matchesLanguage;
    });
  }, [initialArtifacts, searchTerm, selectedCategory, selectedEra, selectedLanguage]);

  const displayedArtifacts = filteredArtifacts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArtifacts.length;

  const loadMore = () => setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedEra("All");
    setSelectedLanguage("All");
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const scrollCategories = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const categoryCards = categories.map((cat) => ({
    name: cat.name,
    icon: categoryIcons[cat.slug] ? 
      React.createElement(categoryIcons[cat.slug], { className: "text-2xl text-green-700 group-hover:text-gold transition-colors" }) : null,
    count: cat.count,
    href: cat.slug === "oral-history" ? "/collections/oral-history" : cat.slug === "library" ? "/collections/library" : `/collections/${cat.slug}`,
  }));

  return (
    <div className="bg-white text-charcoal">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-900 to-green-700 text-white py-16 md:py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-3 drop-shadow">
            Our Collections
          </h1>
          <div className="w-20 h-1 bg-amber-400 mx-auto mb-5" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-green-50/90 px-2">
            Preserving Somaliland's heritage for future generations — over 5,000 artifacts spanning millennia.
          </p>
          <p className="text-sm md:text-base mt-3 text-green-50/70 italic">
            Kudhowaan Qalabka Dhaqanka ee Somaliland
          </p>
        </div>
      </section>

      {/* Category Cards */}
      <section className="py-8 md:py-12 bg-green-50/50 border-b border-green-100">
        <div className="container-custom relative px-4 sm:px-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-serif font-semibold text-green-800">Browse by Category</h2>
            <span className="text-sm text-green-600/60 hidden sm:inline">scroll →</span>
          </div>
          <div className="relative">
            <button
              onClick={() => scrollCategories("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 rounded-full p-2 shadow-md hover:bg-amber-400 hover:text-white transition hidden lg:flex items-center justify-center -ml-2"
              aria-label="Scroll left"
            >
              <FiChevronLeft size={20} />
            </button>
            <div
              ref={scrollContainerRef}
              className="flex overflow-x-auto scrollbar-hide gap-4 md:gap-6 pb-4 px-1 snap-x snap-mandatory"
              style={{ scrollbarWidth: "thin", WebkitOverflowScrolling: "touch" }}
            >
              {categoryCards.map((card) => (
                <Link
                  href={card.href}
                  key={card.name}
                  className="group flex-shrink-0 w-36 sm:w-40 text-center bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-green-100/60 snap-start"
                >
                  <div className="mb-2 flex justify-center h-12 items-center">{card.icon}</div>
                  <h3 className="font-serif font-bold text-green-800 group-hover:text-amber-600 transition text-sm sm:text-base">
                    {card.name}
                  </h3>
                  <p className="text-xs text-green-600/70 mt-1">{card.count} items</p>
                </Link>
              ))}
            </div>
            <button
              onClick={() => scrollCategories("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 rounded-full p-2 shadow-md hover:bg-amber-400 hover:text-white transition hidden lg:flex items-center justify-center -mr-2"
              aria-label="Scroll right"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Sticky Search & Filters Bar */}
      <div
        ref={filterBarRef}
        className="sticky z-30 bg-white border-b border-green-100/60 shadow-sm"
        style={{ top: `${headerHeight}px` }}
      >
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400" />
              <input
                type="text"
                placeholder="Search artifacts by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-green-200 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 bg-white text-base"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="hidden md:flex flex-wrap gap-2">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 rounded-full border border-green-200 focus:border-green-500 text-sm bg-white min-w-[110px]"
                >
                  {allCategories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
                <select
                  value={selectedEra}
                  onChange={(e) => setSelectedEra(e.target.value)}
                  className="px-3 py-2 rounded-full border border-green-200 focus:border-green-500 text-sm bg-white min-w-[100px]"
                >
                  {eras.map((era) => (
                    <option key={era}>{era}</option>
                  ))}
                </select>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="px-3 py-2 rounded-full border border-green-200 focus:border-green-500 text-sm bg-white min-w-[100px]"
                >
                  {languages.map((lang) => (
                    <option key={lang}>{lang}</option>
                  ))}
                </select>
                {(searchTerm || selectedCategory !== "All" || selectedEra !== "All" || selectedLanguage !== "All") && (
                  <button
                    onClick={clearAllFilters}
                    className="px-3 py-2 text-sm text-green-700 hover:text-green-900 underline underline-offset-2"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <button
                onClick={() => setShowMobileFilters(true)}
                className="md:hidden flex items-center gap-1 px-4 py-2 rounded-full bg-green-600 text-white font-medium text-sm shadow-sm"
              >
                <FiFilter size={16} /> Filters
              </button>
              {((selectedCategory !== "All") || (selectedEra !== "All") || (selectedLanguage !== "All")) && (
                <span className="md:hidden text-xs text-green-700 font-medium bg-green-50 px-2 py-1 rounded-full">
                  {[selectedCategory, selectedEra, selectedLanguage].filter(v => v !== "All").length} active
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      {showMobileFilters && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={() => setShowMobileFilters(false)}
        >
          <div
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: "slide-up 0.3s ease-out" }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-xl text-green-800">Filter Collections</h3>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-2 rounded-full hover:bg-green-50 transition"
                aria-label="Close filters"
              >
                <FiX size={24} />
              </button>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-3 border border-green-200 rounded-xl text-base focus:ring-2 focus:ring-green-300"
                >
                  {allCategories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">Era</label>
                <select
                  value={selectedEra}
                  onChange={(e) => setSelectedEra(e.target.value)}
                  className="w-full p-3 border border-green-200 rounded-xl text-base focus:ring-2 focus:ring-green-300"
                >
                  {eras.map((era) => (
                    <option key={era}>{era}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">Language</label>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="w-full p-3 border border-green-200 rounded-xl text-base focus:ring-2 focus:ring-green-300"
                >
                  {languages.map((lang) => (
                    <option key={lang}>{lang}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button
                onClick={clearAllFilters}
                className="flex-1 py-3 border border-green-600 text-green-600 rounded-xl font-medium hover:bg-green-50 transition"
              >
                Clear all
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="flex-1 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition"
              >
                Apply filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Artifact Grid */}
      <section className="py-12 md:py-16">
        <div className="container-custom px-4 sm:px-6">
          {filteredArtifacts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-green-600/70">No artifacts match your criteria.</p>
              <button
                onClick={clearAllFilters}
                className="mt-4 text-amber-600 underline font-medium hover:text-amber-800"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {displayedArtifacts.map((artifact) => (
                  <div key={artifact.slug} className="transform transition duration-300 hover:scale-[1.02]">
                    <ArtifactCard
                      id={artifact.slug}
                      name={artifact.nameEn}
                      category={artifact.category}
                      image={artifact.image}
                      description={artifact.description}
                      era={artifact.era}
                      showDetailsButton={true}
                    />
                  </div>
                ))}
              </div>
              {hasMore && (
                <div className="text-center mt-12">
                  <button
                    onClick={loadMore}
                    className="px-8 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition shadow-md text-base inline-flex items-center gap-2"
                  >
                    Load more artifacts
                  </button>
                </div>
              )}
              <p className="text-center text-sm text-green-600/60 mt-6">
                Showing {displayedArtifacts.length} of {filteredArtifacts.length} artifacts
              </p>
            </>
          )}
        </div>
      </section>

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}