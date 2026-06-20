// app/collections/library/LibraryClient.tsx
"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiDownload, FiBookOpen, FiSearch, FiX, FiChevronDown, FiArrowLeft } from "react-icons/fi";

const ITEMS_PER_PAGE = 6;

// ✅ Match the data type – id is number, not string
interface Publication {
  id: number; // changed from string to number
  title: string;
  author: string;
  year: number;
  type: string;
  cover: string;
  pdf: string;
}

interface LibraryClientProps {
  initialPublications: Publication[];
}

export default function LibraryClient({ initialPublications }: LibraryClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [selectedPdf, setSelectedPdf] = useState<{ url: string; title: string } | null>(null);
  const [pdfError, setPdfError] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const filterBarRef = useRef<HTMLDivElement>(null);

  // Get unique types from the data
  const allTypes = useMemo(
    () => ["All", ...new Set(initialPublications.map((p) => p.type))],
    [initialPublications]
  );

  // Dynamic header height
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

  // Filter & sort
  const filteredPublications = useMemo(() => {
    let filtered = initialPublications.filter((pub) => {
      const matchesSearch =
        pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pub.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === "All" || pub.type === selectedType;
      return matchesSearch && matchesType;
    });
    return filtered.sort((a, b) => b.year - a.year);
  }, [initialPublications, searchTerm, selectedType]);

  const displayedPublications = filteredPublications.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPublications.length;
  const loadMore = () => setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedType("All");
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const handleOpenPdf = (url: string, title: string) => {
    setPdfError(false);
    setSelectedPdf({ url, title });
  };

  // Close modal on ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedPdf) setSelectedPdf(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [selectedPdf]);

  // Prevent body scroll
  useEffect(() => {
    if (selectedPdf) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedPdf]);

  const getGoogleViewerUrl = (pdfUrl: string) =>
    `https://docs.google.com/viewer?url=${encodeURIComponent(pdfUrl)}&embedded=true`;

  return (
    <div className="bg-white text-charcoal">
      {/* Breadcrumb */}
      <div className="border-b border-green-100/60 bg-green-50/30">
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav className="flex flex-wrap items-center gap-1 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-green-700 hover:text-green-900 transition">Home</Link>
              <span className="text-green-300">/</span>
              <Link href="/collections" className="text-green-700 hover:text-green-900 transition">Collections</Link>
              <span className="text-green-300">/</span>
              <span className="text-green-800/80 font-medium" aria-current="page">Library & Publications</span>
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
            Library & Publications
          </h1>
          <div className="w-20 h-1 bg-amber-400 mx-auto mb-5" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-green-50/90 px-2">
            Explore our collection of academic works, museum catalogs, and digitized manuscripts.
          </p>
        </div>
      </section>

      {/* Sticky Search & Filter Bar */}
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
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setVisibleCount(ITEMS_PER_PAGE); }}
                className="w-full pl-10 pr-10 py-2.5 rounded-full border border-green-200 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 bg-white text-base"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition"
                >
                  <FiX size={18} />
                </button>
              )}
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative">
                <select
                  value={selectedType}
                  onChange={(e) => { setSelectedType(e.target.value); setVisibleCount(ITEMS_PER_PAGE); }}
                  className="appearance-none pl-4 pr-10 py-2.5 rounded-full border border-green-200 bg-white text-green-800 focus:outline-none focus:ring-2 focus:ring-green-200 cursor-pointer text-sm"
                >
                  {allTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-green-400 pointer-events-none" size={18} />
              </div>
              {(searchTerm || selectedType !== "All") && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-green-700 underline underline-offset-2 hover:text-green-900 whitespace-nowrap"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>
          <p className="text-sm text-green-600/70 mt-2 text-center md:text-left">
            {filteredPublications.length} publication{filteredPublications.length !== 1 ? "s" : ""} found
          </p>
        </div>
      </div>

      {/* Publications Grid */}
      <section className="py-12 md:py-16">
        <div className="container-custom px-4 sm:px-6">
          {filteredPublications.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-green-600/70">No publications match your criteria.</p>
              <button
                onClick={clearFilters}
                className="mt-4 text-amber-600 underline font-medium hover:text-amber-800"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {displayedPublications.map((pub) => (
                  <div
                    key={pub.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-green-100/60 flex flex-col"
                  >
                    <div className="relative h-64 w-full overflow-hidden bg-green-50">
                      <Image
                        src={pub.cover}
                        alt={pub.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <span
                        className="absolute top-3 left-3 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full shadow-md"
                        style={{ backgroundColor: "var(--color-amber, #F59E0B)", color: "white" }}
                      >
                        {pub.type}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="text-xl font-serif font-bold mb-1 line-clamp-2 text-green-800 group-hover:text-amber-600 transition-colors">
                        {pub.title}
                      </h3>
                      <p className="text-sm text-green-600/70 mb-3">{pub.author} • {pub.year}</p>
                      <div className="flex gap-3 mt-auto pt-3">
                        <button
                          onClick={() => handleOpenPdf(pub.pdf, pub.title)}
                          className="flex-1 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition shadow-sm bg-green-600 text-white hover:bg-green-700"
                        >
                          <FiBookOpen size={14} /> Read Online
                        </button>
                        <a
                          href={pub.pdf}
                          download
                          className="flex-1 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition border-2 border-green-600 text-green-600 hover:bg-green-50"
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
                  <button
                    onClick={loadMore}
                    className="px-8 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition shadow-md text-base inline-flex items-center gap-2"
                  >
                    Load more publications
                  </button>
                </div>
              )}
              <p className="text-center text-sm text-green-600/60 mt-6">
                Showing {displayedPublications.length} of {filteredPublications.length} publications
              </p>
            </>
          )}
        </div>
      </section>

      {/* PDF Modal */}
      {selectedPdf && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedPdf(null)}
          role="dialog"
          aria-modal="true"
          aria-label="PDF viewer"
        >
          <div
            className="bg-white rounded-xl w-full max-w-5xl h-[85vh] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4 border-b border-green-100/60 bg-green-50/30">
              <h3 className="font-serif font-bold truncate pr-4 text-green-800">
                {selectedPdf.title}
              </h3>
              <div className="flex gap-2">
                <a
                  href={selectedPdf.url}
                  download
                  className="p-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition"
                  aria-label="Download PDF"
                >
                  <FiDownload size={18} />
                </a>
                <button
                  onClick={() => setSelectedPdf(null)}
                  className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
                  aria-label="Close"
                >
                  <FiX size={18} />
                </button>
              </div>
            </div>
            <div className="flex-1 w-full bg-gray-100">
              {!pdfError ? (
                <iframe
                  src={selectedPdf.url}
                  className="w-full h-full"
                  title={selectedPdf.title}
                  onError={() => setPdfError(true)}
                />
              ) : (
                <iframe
                  src={getGoogleViewerUrl(selectedPdf.url)}
                  className="w-full h-full"
                  title={`Google Viewer - ${selectedPdf.title}`}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}