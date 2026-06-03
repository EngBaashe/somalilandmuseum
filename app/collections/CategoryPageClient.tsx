"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { FiSearch, FiFilter, FiX, FiArrowLeft } from "react-icons/fi";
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
    <div
      className="bg-white text-black pt-[70px]"
      style={{ backgroundColor: "var(--color-white, #FFFFFF)", color: "var(--color-black, #000000)" }}
    >
      {/* Breadcrumb + Back Button (above hero) */}
      <div className="container-custom py-4 text-sm border-b border-gray-200">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap items-center gap-1 text-xs sm:text-sm" aria-label="Breadcrumb">
            <Link href="/" className="hover:opacity-70 transition" style={{ color: "var(--color-green, #4A7C59)" }}>
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/collections" className="hover:opacity-70 transition" style={{ color: "var(--color-green, #4A7C59)" }}>
              Collections
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600" aria-current="page">{category.name}</span>
          </nav>
          <Link
            href="/collections"
            className="inline-flex items-center gap-1 text-sm text-gray-600 hover:opacity-70 transition shrink-0"
            style={{ color: "var(--color-green, #4A7C59)" }}
          >
            <FiArrowLeft size={14} /> Back to Collections
          </Link>
        </div>
      </div>

      {/* Hero section */}
      <section className="relative py-12 md:py-20 overflow-hidden" style={{ backgroundColor: "var(--color-green, #4A7C59)" }}>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center px-4 sm:px-6 text-white">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-3">
            {category.name}
          </h1>
          <div
            className="w-20 h-1 mx-auto mb-5"
            style={{ backgroundColor: "var(--color-red, #C8102E)" }}
          />
          <p className="text-base md:text-xl max-w-2xl mx-auto text-white/90">
            {category.description}
          </p>
          <p className="text-sm md:text-base mt-3 text-white/70 italic">
            {category.count} artifacts
          </p>
        </div>
      </section>

      {/* Sticky Search Bar - dynamic top */}
      <div
        className="sticky z-30 bg-white border-b border-gray-200 shadow-sm"
        style={{ top: `${headerHeight}px` }}
      >
        <div className="container-custom py-3 md:py-4 px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search artifacts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-300 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green text-base"
              />
            </div>
            <button
              onClick={() => setShowMobileFilters(true)}
              className="md:hidden flex items-center justify-center gap-1 px-4 py-2 rounded-full font-medium"
              style={{ backgroundColor: "var(--color-green, #4A7C59)", color: "white" }}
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
              <h3 className="font-bold text-xl" style={{ color: "var(--color-green, #4A7C59)" }}>
                Filter Artifacts
              </h3>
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
                <label className="block text-sm font-medium mb-2 text-gray-700">Search</label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-green"
                  placeholder="Search artifacts..."
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={clearSearch}
                className="flex-1 py-3 border rounded-full font-medium transition"
                style={{ borderColor: "var(--color-green, #4A7C59)", color: "var(--color-green, #4A7C59)" }}
              >
                Clear
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="flex-1 py-3 rounded-full font-medium transition hover:opacity-90"
                style={{ backgroundColor: "var(--color-green, #4A7C59)", color: "white" }}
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
                className="mt-4 underline font-medium"
                style={{ color: "var(--color-red, #C8102E)" }}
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
                    className="px-6 py-3 sm:px-8 sm:py-3 rounded-full font-semibold transition shadow-md hover:opacity-90 text-base"
                    style={{ backgroundColor: "var(--color-green, #4A7C59)", color: "white" }}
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