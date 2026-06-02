"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { FiSearch, FiFilter, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { 
  FaLandmark, FaBookOpen, FaCamera, FaMicrophone, 
  FaPalette, FaLeaf, FaDatabase, FaArchive 
} from "react-icons/fa";
import { artifacts, categories } from "./data";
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

function getCategoryIcon(slug: string) {
  const Icon = categoryIcons[slug];
  return Icon ? <Icon className="text-3xl text-deep-green group-hover:text-gold transition-colors" /> : null;
}

const categoryCards = categories.map((cat) => ({
  name: cat.name,
  icon: getCategoryIcon(cat.slug),
  count: cat.count,
  href: cat.slug === "oral-history" ? "/collections/oral-history" : cat.slug === "library" ? "/collections/library" : `/collections/${cat.slug}`,
}));

const allCategories = ["All", ...categories.map((c) => c.name)];
const eras = ["All", "Ancient", "Medieval", "Modern"];
const languages = ["All", "Arabic", "Somali", "English"];

export default function CollectionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedEra, setSelectedEra] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);

  // Dynamically get header height
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const updateHeaderHeight = () => {
      const height = header.getBoundingClientRect().height;
      setHeaderHeight(height);
    };

    updateHeaderHeight();

    // Use ResizeObserver to detect header size changes (e.g., on scroll padding change)
    const resizeObserver = new ResizeObserver(updateHeaderHeight);
    resizeObserver.observe(header);

    // Also update on scroll (because header padding changes on scroll)
    window.addEventListener("scroll", updateHeaderHeight);
    window.addEventListener("resize", updateHeaderHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateHeaderHeight);
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, []);

  // Prevent body scroll when mobile filters are open
  useEffect(() => {
    if (showMobileFilters) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showMobileFilters]);

  const filteredArtifacts = useMemo(() => {
    return artifacts.filter((artifact) => {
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
  }, [searchTerm, selectedCategory, selectedEra, selectedLanguage]);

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

  return (
    <div className="bg-white text-charcoal">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-deep-green to-green text-white py-16 md:py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-3">
            Our Collections
          </h1>
          <div className="w-20 h-1 bg-gold mx-auto mb-5" />
          <p className="text-base md:text-xl max-w-2xl mx-auto text-beige/90 px-2">
            Preserving Somaliland's heritage for future generations — over 5,000 artifacts spanning
            millennia.
          </p>
          <p className="text-sm md:text-base mt-3 text-beige/70 italic">
            Kudhowaan Qalabka Dhaqanka ee Somaliland
          </p>
        </div>
      </section>

      {/* Category Cards (horizontal scroll) */}
      <section className="py-8 md:py-12 bg-beige/20 border-b border-beige/40">
        <div className="container-custom relative">
          <button
            onClick={() => scrollCategories("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 rounded-full p-2 shadow-md hover:bg-gold hover:text-white transition hidden lg:flex items-center justify-center"
            aria-label="Scroll left"
          >
            <FiChevronLeft size={20} />
          </button>
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto scrollbar-hide gap-4 md:gap-6 pb-4 px-2 snap-x snap-mandatory"
            style={{ scrollbarWidth: "thin", WebkitOverflowScrolling: "touch" }}
          >
            {categoryCards.map((card) => (
              <Link
                href={card.href}
                key={card.name}
                className="group flex-shrink-0 w-32 sm:w-36 text-center bg-white rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-beige/30 snap-start"
              >
                <div className="mb-2 flex justify-center">{card.icon}</div>
                <h3 className="font-serif font-bold text-deep-green group-hover:text-gold transition text-sm sm:text-base">
                  {card.name}
                </h3>
                <p className="text-xs text-charcoal/50 mt-1">{card.count} items</p>
              </Link>
            ))}
          </div>
          <button
            onClick={() => scrollCategories("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 rounded-full p-2 shadow-md hover:bg-gold hover:text-white transition hidden lg:flex items-center justify-center"
            aria-label="Scroll right"
          >
            <FiChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* Sticky Search & Filters Bar - with dynamic top */}
      <div
        ref={filterBarRef}
        className="sticky z-30 bg-white border-b border-beige/20 shadow-sm"
        style={{ top: `${headerHeight}px` }}
      >
        <div className="container-custom py-4 px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search artifacts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-beige/50 focus:border-green focus:outline-none focus:ring-1 focus:ring-green text-base"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowMobileFilters(true)}
                className="md:hidden flex items-center justify-center gap-1 px-4 py-2 rounded-full bg-green text-white font-medium"
              >
                <FiFilter size={16} /> Filters
              </button>
              <div className="hidden md:flex flex-wrap gap-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 rounded-full border border-beige/50 focus:border-green text-sm bg-white"
                >
                  {allCategories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
                <select
                  value={selectedEra}
                  onChange={(e) => setSelectedEra(e.target.value)}
                  className="px-3 py-2 rounded-full border border-beige/50 focus:border-green text-sm bg-white"
                >
                  {eras.map((era) => (
                    <option key={era}>{era}</option>
                  ))}
                </select>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="px-3 py-2 rounded-full border border-beige/50 focus:border-green text-sm bg-white"
                >
                  {languages.map((lang) => (
                    <option key={lang}>{lang}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {showMobileFilters && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-all"
          onClick={() => setShowMobileFilters(false)}
        >
          <div
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-5 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-bold text-xl">Filter Collections</h3>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition"
                aria-label="Close filters"
              >
                <FiX size={24} />
              </button>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg text-base"
                >
                  {allCategories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Era</label>
                <select
                  value={selectedEra}
                  onChange={(e) => setSelectedEra(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg text-base"
                >
                  {eras.map((era) => (
                    <option key={era}>{era}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Language</label>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg text-base"
                >
                  {languages.map((lang) => (
                    <option key={lang}>{lang}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={clearAllFilters}
                className="flex-1 py-3 border border-green text-green rounded-full font-medium hover:bg-green/5 transition"
              >
                Clear all
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="flex-1 py-3 bg-green text-white rounded-full font-medium hover:bg-green/90 transition"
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
            <div className="text-center py-12">
              <p className="text-lg text-gray-500">No artifacts match your criteria.</p>
              <button
                onClick={clearAllFilters}
                className="mt-4 text-gold underline font-medium"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {displayedArtifacts.map((artifact) => (
                  <ArtifactCard
                    key={artifact.slug}
                    id={artifact.slug}
                    name={artifact.nameEn}
                    category={artifact.category}
                    image={artifact.image}
                    description={artifact.description}
                    era={artifact.era}
                    showDetailsButton={true}
                  />
                ))}
              </div>
              {hasMore && (
                <div className="text-center mt-10 md:mt-12">
                  <button
                    onClick={loadMore}
                    className="px-6 py-3 sm:px-8 sm:py-3 bg-green text-white rounded-full font-semibold hover:bg-green/90 transition shadow-md text-base"
                  >
                    Load more artifacts
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}