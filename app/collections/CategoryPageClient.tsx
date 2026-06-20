// app/collections/CategoryPageClient.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { FiSearch, FiFilter, FiX, FiArrowLeft } from "react-icons/fi";
import ArtifactCard from "../components/ArtifactCard";

const ITEMS_PER_PAGE = 6;

interface Artifact {
  slug: string;
  nameEn: string;
  category: string;
  image: string;
  description: string;
  era: string;
  nameAr?: string;
}

interface CategoryPageClientProps {
  categoryName: string;
  categoryDescription: string;
  initialArtifacts: Artifact[];
}

export default function CategoryPageClient({
  categoryName,
  categoryDescription,
  initialArtifacts,
}: CategoryPageClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const filterBarRef = useRef<HTMLDivElement>(null);

  // Dynamic header height for sticky bar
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

  // Lock body scroll when mobile filters open
  useEffect(() => {
    if (showMobileFilters) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [showMobileFilters]);

  // Filter only by search term – category is already pre‑filtered on the server
  const filteredArtifacts = initialArtifacts.filter((artifact) =>
    artifact.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
    artifact.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const displayedArtifacts = filteredArtifacts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArtifacts.length;
  const loadMore = () => setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  const clearSearch = () => setSearchTerm("");

  return (
    <div className="bg-white text-charcoal">
      {/* Breadcrumb + Back Button */}
      <div className="border-b border-green-100/60 bg-green-50/30">
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav className="flex flex-wrap items-center gap-1 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-green-700 hover:text-green-900 transition">Home</Link>
              <span className="text-green-300">/</span>
              <Link href="/collections" className="text-green-700 hover:text-green-900 transition">Collections</Link>
              <span className="text-green-300">/</span>
              <span className="text-green-800/80 font-medium" aria-current="page">{categoryName}</span>
            </nav>
            <Link
              href="/collections"
              className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-900 transition shrink-0"
            >
              <FiArrowLeft size={14} /> Back to Collections
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-900 to-green-700 text-white py-16 md:py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-3 drop-shadow">
            {categoryName}
          </h1>
          <div className="w-20 h-1 bg-amber-400 mx-auto mb-5" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-green-50/90 px-2">
            {categoryDescription}
          </p>
          <p className="text-sm md:text-base mt-3 text-green-50/70 italic">
            {initialArtifacts.length} artifacts in this collection
          </p>
        </div>
      </section>

      {/* Sticky Search Bar */}
      <div
        ref={filterBarRef}
        className="sticky z-30 bg-white border-b border-green-100/60 shadow-sm"
        style={{ top: `${headerHeight}px` }}
      >
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400" />
              <input
                type="text"
                placeholder="Search in this category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-green-200 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 bg-white text-base"
              />
            </div>
            <div className="flex items-center gap-2">
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="text-sm text-green-700 underline underline-offset-2 hover:text-green-900 whitespace-nowrap"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setShowMobileFilters(true)}
                className="md:hidden flex items-center gap-1 px-4 py-2 rounded-full bg-green-600 text-white font-medium text-sm shadow-sm"
              >
                <FiFilter size={16} /> Filters
              </button>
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
              <h3 className="font-bold text-xl text-green-800">Filter Artifacts</h3>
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
                <label className="block text-sm font-medium text-green-700 mb-2">Search</label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full p-3 border border-green-200 rounded-xl text-base focus:ring-2 focus:ring-green-300"
                  placeholder="Search artifacts..."
                />
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => { clearSearch(); setShowMobileFilters(false); }}
                className="flex-1 py-3 border border-green-600 text-green-600 rounded-xl font-medium hover:bg-green-50 transition"
              >
                Clear
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="flex-1 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition"
              >
                Apply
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
              <p className="text-lg text-green-600/70">No artifacts match your search.</p>
              <button
                onClick={clearSearch}
                className="mt-4 text-amber-600 underline font-medium hover:text-amber-800"
              >
                Clear search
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
      `}</style>
    </div>
  );
}