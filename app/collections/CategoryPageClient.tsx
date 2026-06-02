"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { FiSearch, FiFilter, FiX } from "react-icons/fi";
import { artifacts, categories } from "./data";
import ArtifactCard from "../components/ArtifactCard";

const ITEMS_PER_PAGE = 6;

interface CategoryPageClientProps {
  categorySlug: string;
}

export default function CategoryPageClient({ categorySlug }: CategoryPageClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);

  const category = categories.find(c => c.slug === categorySlug);
  if (!category) return <div>Category not found</div>;

  // Dynamic header height for sticky search bar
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

  // Prevent body scroll when mobile filters open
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
      const matchesSearch = artifact.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
        artifact.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = artifact.category === categorySlug;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, categorySlug]);

  const displayedArtifacts = filteredArtifacts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArtifacts.length;
  const loadMore = () => setVisibleCount(prev => prev + ITEMS_PER_PAGE);
  const clearSearch = () => setSearchTerm("");

  return (
    <div className="bg-white text-charcoal">
      {/* Breadcrumb - responsive */}
      <div className="bg-beige/10 py-2 md:py-3 border-b border-beige/20">
        <div className="container-custom px-4 sm:px-6">
          <div className="text-sm md:text-base">
            <Link href="/" className="hover:text-gold transition">Home</Link>{" / "}
            <Link href="/collections" className="hover:text-gold transition">Collections</Link>{" / "}
            <span className="text-gold font-medium">{category.name}</span>
          </div>
        </div>
      </div>

      {/* Hero section */}
      <section className="relative bg-gradient-to-r from-deep-green to-green text-white py-12 md:py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-3">
            {category.name}
          </h1>
          <div className="w-20 h-1 bg-gold mx-auto mb-5" />
          <p className="text-base md:text-xl max-w-2xl mx-auto text-beige/90">
            {category.description}
          </p>
          <p className="text-sm md:text-base mt-3 text-beige/70 italic">
            {category.count} artifacts
          </p>
        </div>
      </section>

      {/* Sticky Search Bar - dynamic top */}
      <div
        className="sticky z-30 bg-white border-b border-beige/20 shadow-sm"
        style={{ top: `${headerHeight}px` }}
      >
        <div className="container-custom py-3 md:py-4 px-4 sm:px-6">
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
            <button
              onClick={() => setShowMobileFilters(true)}
              className="md:hidden flex items-center justify-center gap-1 px-4 py-2 rounded-full bg-green text-white font-medium"
            >
              <FiFilter size={16} /> Filters
            </button>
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
              <h3 className="font-bold text-xl">Filter Artifacts</h3>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition"
                aria-label="Close"
              >
                <FiX size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Search</label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg text-base"
                  placeholder="Search artifacts..."
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={clearSearch}
                className="flex-1 py-3 border border-green text-green rounded-full font-medium hover:bg-green/5 transition"
              >
                Clear
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="flex-1 py-3 bg-green text-white rounded-full font-medium hover:bg-green/90 transition"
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
            <div className="text-center py-12">
              <p className="text-lg text-gray-500">No artifacts match your search.</p>
              <button
                onClick={clearSearch}
                className="mt-4 text-gold underline font-medium"
              >
                Clear search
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