"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiDownload, FiBookOpen, FiSearch, FiX, FiChevronDown, FiArrowLeft } from "react-icons/fi";
import { publications } from "../data";

const ITEMS_PER_PAGE = 6;
const allTypes = ["All", ...new Set(publications.map(p => p.type))];

export default function LibraryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [selectedPdf, setSelectedPdf] = useState<{ url: string; title: string } | null>(null);
  const [pdfError, setPdfError] = useState(false);

  // Filter & sort publications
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

  // Prevent body scroll when modal open
  useEffect(() => {
    if (selectedPdf) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedPdf]);

  // Google Docs viewer fallback
  const getGoogleViewerUrl = (pdfUrl: string) => {
    return `https://docs.google.com/viewer?url=${encodeURIComponent(pdfUrl)}&embedded=true`;
  };

  return (
    <div className="bg-white text-black pt-[70px]" style={{ backgroundColor: "var(--color-white, #FFFFFF)", color: "var(--color-black, #000000)" }}>
      {/* Breadcrumb + Back Button */}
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
            <span className="text-gray-600" aria-current="page">Library & Publications</span>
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

      {/* Hero Section */}
      <section className="relative py-16 md:py-20 overflow-hidden" style={{ backgroundColor: "var(--color-green, #4A7C59)" }}>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center text-white">
          <h1 className="text-3xl md:text-5xl font-serif font-bold">Library & Publications</h1>
          <div className="w-20 h-1 mx-auto my-4" style={{ backgroundColor: "var(--color-red, #C8102E)" }} />
          <p className="text-base md:text-xl max-w-2xl mx-auto text-white/90">
            Explore our collection of academic works, museum catalogs, and digitized manuscripts.
          </p>
        </div>
      </section>

      {/* Sticky Search & Filter Bar */}
      <div className="sticky top-[70px] z-30 bg-white border-b border-gray-200 shadow-sm py-5">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md w-full">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setVisibleCount(ITEMS_PER_PAGE); }}
                className="w-full pl-10 pr-10 py-2.5 rounded-full border border-gray-300 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red transition"
                >
                  <FiX size={18} />
                </button>
              )}
            </div>
            <div className="relative">
              <select
                value={selectedType}
                onChange={(e) => { setSelectedType(e.target.value); setVisibleCount(ITEMS_PER_PAGE); }}
                className="appearance-none pl-4 pr-10 py-2.5 rounded-full border border-gray-300 bg-white text-black focus:outline-none focus:ring-2 focus:ring-green cursor-pointer"
              >
                {allTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
            </div>
          </div>
          <p className="text-center text-sm text-gray-500 mt-3">
            {filteredPublications.length} publication{filteredPublications.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      {/* Publications Grid */}
      <div className="container-custom py-12">
        {filteredPublications.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-gray-500">No publications match your criteria.</p>
            <button
              onClick={clearFilters}
              className="mt-4 underline hover:no-underline transition"
              style={{ color: "var(--color-red, #C8102E)" }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedPublications.map(pub => (
                <div
                  key={pub.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 flex flex-col"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={pub.cover}
                      alt={pub.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <span
                        className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: "var(--color-red, #C8102E)", color: "white" }}
                      >
                        {pub.type}
                      </span>
                    </div>
                    <h3
                      className="text-xl font-serif font-bold mb-1 line-clamp-2 transition-colors"
                      style={{ color: "var(--color-green, #4A7C59)" }}
                    >
                      {pub.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">{pub.author} • {pub.year}</p>
                    <div className="flex gap-3 mt-auto pt-3">
                      <button
                        onClick={() => handleOpenPdf(pub.pdf, pub.title)}
                        className="flex-1 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition shadow-sm"
                        style={{ backgroundColor: "var(--color-green, #4A7C59)", color: "white" }}
                      >
                        <FiBookOpen size={14} /> Read Online
                      </button>
                      <a
                        href={pub.pdf}
                        download
                        className="flex-1 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition border hover:bg-opacity-10"
                        style={{ borderColor: "var(--color-green, #4A7C59)", color: "var(--color-green, #4A7C59)" }}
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
                  className="px-8 py-3 rounded-full font-semibold transition shadow-md hover:opacity-90"
                  style={{ backgroundColor: "var(--color-green, #4A7C59)", color: "white" }}
                >
                  Load more publications
                </button>
              </div>
            )}
          </>
        )}
      </div>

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
            className="bg-white rounded-xl w-full max-w-5xl h-[85vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50">
              <h3 className="font-serif font-bold truncate pr-4" style={{ color: "var(--color-green, #4A7C59)" }}>
                {selectedPdf.title}
              </h3>
              <div className="flex gap-2">
                <a
                  href={selectedPdf.url}
                  download
                  className="p-2 rounded-full transition"
                  style={{ backgroundColor: "var(--color-green, #4A7C59)", color: "white" }}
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
              {/* Hidden fallback – will be shown if both iframes fail (rare) */}
              <div className="hidden" id="pdf-fallback">
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                  <p className="text-red-600 mb-2" style={{ color: "var(--color-red, #C8102E)" }}>
                    Unable to preview PDF.
                  </p>
                  <p className="text-gray-500 text-sm mb-4">
                    Your browser cannot display this PDF. You can still download it.
                  </p>
                  <a
                    href={selectedPdf.url}
                    download
                    className="px-4 py-2 rounded-full text-sm flex items-center gap-2"
                    style={{ backgroundColor: "var(--color-green, #4A7C59)", color: "white" }}
                  >
                    <FiDownload size={14} /> Download PDF
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer (as shown in your image) */}
      <footer className="border-t border-gray-200 py-12 mt-16" style={{ backgroundColor: "var(--color-white, #FFFFFF)" }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h4 className="font-serif font-bold text-lg mb-3" style={{ color: "var(--color-green, #4A7C59)" }}>
                Museum Catalog 2024: Archaeology
              </h4>
              <p className="text-sm text-gray-600">S. Abdi et al.</p>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg mb-3" style={{ color: "var(--color-green, #4A7C59)" }}>
                Museum
              </h4>
              <p className="text-sm text-gray-600">Main Room, Somaliland</p>
              <p className="text-sm text-gray-600 mt-2">+252 63 681 9294</p>
              <p className="text-sm text-gray-600">info@somalilandmuseum.org</p>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg mb-3" style={{ color: "var(--color-green, #4A7C59)" }}>
                About Us
              </h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li><Link href="/about" className="hover:opacity-70 transition">Our Mission</Link></li>
                <li><Link href="/privacy" className="hover:opacity-70 transition">Privacy Policy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg mb-3" style={{ color: "var(--color-green, #4A7C59)" }}>
                Hours
              </h4>
              <p className="text-sm text-gray-600">TUE–SAT: 9:00 AM – 5:00 PM</p>
              <p className="text-sm text-gray-600">Sun: 12:00 PM – 5:00 PM</p>
              <p className="text-sm text-gray-600">Mon: Closed</p>
              <div className="mt-4">
                <p className="text-xs text-gray-500">Member of</p>
                <p className="text-sm font-semibold" style={{ color: "var(--color-green, #4A7C59)" }}>
                  International Council of Museums (ICOM)
                </p>
              </div>
            </div>
          </div>
          <div className="text-center text-xs text-gray-400 mt-8 pt-4 border-t border-gray-100">
            © {new Date().getFullYear()} Museum of Somaliland. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}