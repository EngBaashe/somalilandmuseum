"use client";

import { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { FiSearch, FiFilter, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { 
  FaLandmark, FaBookOpen, FaCamera, FaMicrophone, 
  FaPalette, FaLeaf, FaDatabase, FaArchive 
} from "react-icons/fa";
import { artifacts, categories } from "./data";
import ArtifactCard from "../components/ArtifactCard";

const ITEMS_PER_PAGE = 6;

// Professional icons from FontAwesome
const categoryIcons: Record<string, React.ElementType> = {
  archaeology: FaLandmark,
  manuscripts: FaBookOpen,
  photographs: FaCamera,
  "oral-history": FaMicrophone,
  "traditional-arts": FaPalette,
  "natural-history": FaLeaf,
  library: FaDatabase,   // or FaArchive
  "digital-archive": FaArchive,
};

function getCategoryIcon(slug: string) {
  const Icon = categoryIcons[slug];
  return Icon ? <Icon className="text-3xl text-deep-green group-hover:text-gold transition-colors" /> : null;
}

const categoryCards = categories.map((cat) => {
  let href;
  if (cat.slug === "oral-history") {
    href = "/collections/oral-history";
  } else if (cat.slug === "library") {
    href = "/collections/library";
  } else {
    href = `/collections/${cat.slug}`;
  }
  return {
    name: cat.name,
    icon: getCategoryIcon(cat.slug),
    count: cat.count,
    href,
  };
});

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
  const scrollContainerRef = useRef<HTMLDivElement>(null);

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
      <section className="relative bg-gradient-to-r from-deep-green to-green text-white py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4">
            Our Collections
          </h1>
          <div className="w-20 h-1 bg-gold mx-auto mb-5" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-beige/90">
            Preserving Somaliland's heritage for future generations — over 5,000 artifacts spanning
            millennia.
          </p>
          <p className="text-sm md:text-base mt-3 text-beige/70 italic">
            Kudhowaan Qalabka Dhaqanka ee Somaliland
          </p>
        </div>
      </section>

      {/* Category Cards (horizontal scroll) */}
      <section className="py-12 bg-beige/20 border-b border-beige/40">
        <div className="container-custom">
          <div className="relative">
            <button
              onClick={() => scrollCategories("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 rounded-full p-1.5 shadow-md hover:bg-gold hover:text-white transition hidden md:block"
            >
              <FiChevronLeft size={20} />
            </button>
            <div
              ref={scrollContainerRef}
              className="flex overflow-x-auto scrollbar-hide custom-scrollbar gap-6 pb-4 px-2"
              style={{ scrollbarWidth: "thin", scrollbarColor: "#4A7C59 #f1f1f1" }}
            >
              {categoryCards.map((card) => (
                <Link
                  href={card.href}
                  key={card.name}
                  className="group flex-shrink-0 w-36 text-center bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-beige/30"
                >
                  <div className="mb-2 flex justify-center">{card.icon}</div>
                  <h3 className="font-serif font-bold text-deep-green group-hover:text-gold transition">
                    {card.name}
                  </h3>
                  <p className="text-xs text-charcoal/50 mt-1">{card.count} items</p>
                </Link>
              ))}
            </div>
            <button
              onClick={() => scrollCategories("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 rounded-full p-1.5 shadow-md hover:bg-gold hover:text-white transition hidden md:block"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Search & Filters Bar */}
      <section className="py-8 bg-white sticky top-[70px] z-30 border-b border-beige/20 shadow-sm">
        <div className="container-custom">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="relative flex-1 min-w-[200px]">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search artifacts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-beige/50 focus:border-green focus:outline-none focus:ring-1 focus:ring-green"
              />
            </div>
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="md:hidden flex items-center gap-1 px-4 py-2 rounded-full bg-green text-white"
            >
              <FiFilter size={16} /> Filters
            </button>
            <div className="hidden md:flex gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 rounded-full border border-beige/50 focus:border-green text-sm"
              >
                {allCategories.map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
              <select
                value={selectedEra}
                onChange={(e) => setSelectedEra(e.target.value)}
                className="px-3 py-2 rounded-full border border-beige/50 focus:border-green text-sm"
              >
                {eras.map((era) => (
                  <option key={era}>{era}</option>
                ))}
              </select>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="px-3 py-2 rounded-full border border-beige/50 focus:border-green text-sm"
              >
                {languages.map((lang) => (
                  <option key={lang}>{lang}</option>
                ))}
              </select>
            </div>
          </div>
          {showMobileFilters && (
            <div
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowMobileFilters(false)}
            >
              <div
                className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg">Filters</h3>
                  <button onClick={() => setShowMobileFilters(false)}>
                    <FiX size={24} />
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full p-2 border rounded-md"
                    >
                      {allCategories.map((cat) => (
                        <option key={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Era</label>
                    <select
                      value={selectedEra}
                      onChange={(e) => setSelectedEra(e.target.value)}
                      className="w-full p-2 border rounded-md"
                    >
                      {eras.map((era) => (
                        <option key={era}>{era}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Language</label>
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      className="w-full p-2 border rounded-md"
                    >
                      {languages.map((lang) => (
                        <option key={lang}>{lang}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="mt-6 w-full bg-green text-white py-2 rounded-full"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Artifact Grid */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          {filteredArtifacts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-gray-500">No artifacts match your criteria.</p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                  setSelectedEra("All");
                  setSelectedLanguage("All");
                }}
                className="mt-4 text-gold underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
                <div className="text-center mt-12">
                  <button
                    onClick={loadMore}
                    className="px-8 py-3 bg-green text-white rounded-full font-semibold hover:bg-green/90 transition shadow-md"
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