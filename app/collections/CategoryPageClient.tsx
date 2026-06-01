"use client";

import { useState, useMemo } from "react";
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

  const category = categories.find(c => c.slug === categorySlug);
  if (!category) return <div>Category not found</div>;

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
    <div className="bg-white text-charcoal pt-[19px]">
      {/* Breadcrumb */}
      <div className="bg-beige/10 py-3 border-b border-beige/20">
        <div className="container-custom">
          <div className="text-sm">
            <Link href="/" className="hover:text-gold">Home</Link> /{" "}
            <Link href="/collections" className="hover:text-gold">Collections</Link> /{" "}
            <span className="text-gold">{category.name}</span>
          </div>
        </div>
      </div>

      {/* Hero section */}
      <section className="relative bg-gradient-to-r from-deep-green to-green text-white py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('/images/heroimage.jpg')" }} />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4">{category.name}</h1>
          <div className="w-20 h-1 bg-gold mx-auto mb-5" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-beige/90">{category.description}</p>
          <p className="text-sm md:text-base mt-3 text-beige/70 italic">{category.count} artifacts</p>
        </div>
      </section>

      {/* Sticky Search Bar */}
      <div className="sticky top-[70px] z-30 bg-white border-b border-beige/20 shadow-sm py-4">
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
            <button onClick={() => setShowMobileFilters(!showMobileFilters)} className="md:hidden flex items-center gap-1 px-4 py-2 rounded-full bg-green text-white">
              <FiFilter size={16} /> Filters
            </button>
          </div>
          {showMobileFilters && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)}>
              <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4"><h3 className="font-bold text-lg">Filters</h3><button onClick={() => setShowMobileFilters(false)}><FiX size={24} /></button></div>
                <div className="space-y-4">
                  <div><label className="block text-sm font-medium mb-1">Search</label><input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full p-2 border rounded-md" placeholder="Search artifacts" /></div>
                </div>
                <button onClick={() => setShowMobileFilters(false)} className="mt-6 w-full bg-green text-white py-2 rounded-full">Apply Filters</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Artifact Grid */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          {filteredArtifacts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-gray-500">No artifacts match your search.</p>
              <button onClick={clearSearch} className="mt-4 text-gold underline">Clear search</button>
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
                  <button onClick={loadMore} className="px-8 py-3 bg-green text-white rounded-full font-semibold hover:bg-green/90 transition shadow-md">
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