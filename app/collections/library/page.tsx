"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiDownload, FiBookOpen, FiSearch, FiX, FiChevronDown } from "react-icons/fi";
import { publications } from "../data";

const ITEMS_PER_PAGE = 6;
const allTypes = ["All", ...new Set(publications.map(p => p.type))];

export default function LibraryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [selectedPdf, setSelectedPdf] = useState<{ url: string; title: string } | null>(null);
  const [iframeError, setIframeError] = useState(false);

  const filteredPublications = useMemo(() => {
    let filtered = publications.filter(pub => {
      const matchesSearch = pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pub.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === "All" || pub.type === selectedType;
      return matchesSearch && matchesType;
    });
    return filtered.sort((a, b) => b.year - a.year);
  }, [searchTerm, selectedType]);

  const displayedPublications = filteredPublications.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPublications.length;
  const loadMore = () => setVisibleCount(prev => prev + ITEMS_PER_PAGE);
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedType("All");
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const handleOpenPdf = (url: string, title: string) => {
    setIframeError(false);
    setSelectedPdf({ url, title });
  };

  return (
    <div className="bg-white text-charcoal pt-[70px]">
      {/* Breadcrumb */}
      <div className="container-custom py-4 text-sm border-b border-beige/20">
        <div className="flex flex-wrap items-center gap-1">
          <Link href="/" className="hover:text-gold">Home</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-gold">Collections</Link>
          <span>/</span>
          <span className="text-gold">Library & Publications</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-deep-green to-green text-white py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('/images/heroimage.jpg')" }} />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold">Library & Publications</h1>
          <div className="w-20 h-1 bg-gold mx-auto my-4" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-beige/90">
            Explore our collection of academic works, museum catalogs, and digitized manuscripts.
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <div className="sticky top-[70px] z-30 bg-white border-b border-beige/20 shadow-sm py-6">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md w-full">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setVisibleCount(ITEMS_PER_PAGE); }}
                className="w-full pl-10 pr-10 py-2 rounded-full border border-beige/50 focus:border-green focus:outline-none focus:ring-1 focus:ring-green"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gold">
                  <FiX size={16} />
                </button>
              )}
            </div>
            <div className="relative">
              <select
                value={selectedType}
                onChange={(e) => { setSelectedType(e.target.value); setVisibleCount(ITEMS_PER_PAGE); }}
                className="appearance-none pl-4 pr-10 py-2 rounded-full border border-beige/50 bg-white text-charcoal focus:border-green focus:outline-none focus:ring-1 focus:ring-green cursor-pointer"
              >
                {allTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          </div>
          <p className="text-center text-sm text-charcoal/60 mt-3">
            {filteredPublications.length} publication{filteredPublications.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="container-custom py-12">
        {filteredPublications.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-gray-500">No publications match your criteria.</p>
            <button onClick={clearFilters} className="mt-4 text-gold underline">Clear filters</button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedPublications.map(pub => (
                <div key={pub.id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-beige/30 flex flex-col">
                  <div className="relative h-64 w-full overflow-hidden bg-beige/20">
                    <Image src={pub.cover} alt={pub.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-red px-2 py-0.5 rounded-full bg-beige/20 group-hover:text-green transition-colors">
                        {pub.type}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-deep-green mb-1 line-clamp-2 group-hover:text-green transition-colors">
                      {pub.title}
                    </h3>
                    <p className="text-sm text-charcoal/60 mb-3">{pub.author} • {pub.year}</p>
                    <div className="flex gap-3 mt-auto pt-3">
                      <button
                        onClick={() => handleOpenPdf(pub.pdf, pub.title)}
                        className="flex-1 bg-green text-white py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:bg-green/90 transition shadow-sm"
                      >
                        <FiBookOpen size={14} /> Read Online
                      </button>
                      <a
                        href={pub.pdf}
                        download
                        className="flex-1 border border-green text-green py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:bg-green/10 transition"
                      >
                        <FiDownload size={14} /> PDF
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {hasMore && (
              <div className="text-center mt-12">
                <button onClick={loadMore} className="px-8 py-3 bg-green text-white rounded-full font-semibold hover:bg-green/90 transition shadow-md">
                  Load more publications
                </button>
              </div>
            )}
          </>
        )}
      </div>

{/* PDF Modal with object tag for inline display */}
{selectedPdf && (
  <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setSelectedPdf(null)}>
    <div className="bg-white rounded-xl w-full max-w-5xl h-[85vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
      <div className="flex justify-between items-center p-4 border-b bg-beige/10">
        <h3 className="font-serif font-bold text-deep-green truncate">{selectedPdf.title}</h3>
        <div className="flex gap-2">
          <a href={selectedPdf.url} download className="p-2 rounded-full bg-green text-white hover:bg-green/90 transition" title="Download PDF">
            <FiDownload size={18} />
          </a>
          <button onClick={() => setSelectedPdf(null)} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition" aria-label="Close">
            <FiX size={18} />
          </button>
        </div>
      </div>
      <div className="flex-1 w-full bg-gray-100">
        <object
          data={selectedPdf.url}
          type="application/pdf"
          className="w-full h-full"
          onError={() => setIframeError(true)}
        >
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <p className="text-red-600 mb-2">Unable to preview PDF.</p>
            <p className="text-gray-500 text-sm">Your browser may not support PDF embedding. You can still download it.</p>
            <a href={selectedPdf.url} download className="mt-4 px-4 py-2 bg-green text-white rounded-full text-sm flex items-center gap-2">
              <FiDownload size={14} /> Download PDF
            </a>
          </div>
        </object>
      </div>
    </div>
  </div>
)}
    </div>
  );
}