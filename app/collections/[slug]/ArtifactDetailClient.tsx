"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiDownload,
  FiMapPin,
  FiCalendar,
  FiTag,
  FiCheck,
  FiCopy,
  FiBookmark,
  FiArrowLeft,
  FiMaximize2,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiPackage,
  FiCheckCircle,
  FiShare2,
} from "react-icons/fi";
import ArtifactCard from "@/app/components/ArtifactCard";

interface Artifact {
  slug: string;
  nameEn: string;
  nameSo?: string;
  nameAr?: string;
  category: string;
  era: string;
  foundAt?: string;
  material?: string;
  condition?: string;
  description: string;
  image: string;
  images?: string[];
  provenance?: string;
  research?: string;
  relatedSlugs?: string[];
}

interface ArtifactDetailClientProps {
  artifact: Artifact;
  allArtifacts: Artifact[];
}

export default function ArtifactDetailClient({
  artifact,
  allArtifacts,
}: ArtifactDetailClientProps) {
  const [activeTab, setActiveTab] = useState<"details" | "provenance" | "research">("details");
  const [selectedImage, setSelectedImage] = useState(artifact.image);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const lightboxImageRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const categoryName = artifact.category.charAt(0).toUpperCase() + artifact.category.slice(1);
  const allImages = artifact.images ? [artifact.image, ...artifact.images] : [artifact.image];
  const hasMultipleImages = allImages.length > 1;

  // Sync index when selectedImage changes
  useEffect(() => {
    const idx = allImages.findIndex((img) => img === selectedImage);
    if (idx !== -1) setSelectedImageIndex(idx);
  }, [selectedImage, allImages]);

  // Load bookmark state from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("researchList");
    if (stored) {
      const list = JSON.parse(stored);
      setIsBookmarked(list.includes(artifact.slug));
    }
  }, [artifact.slug]);

  // Auto‑advance logic
  useEffect(() => {
    if (!hasMultipleImages || !isAutoPlaying) return;
    autoPlayRef.current = setInterval(() => {
      setSelectedImageIndex((prev) => {
        const next = (prev + 1) % allImages.length;
        setSelectedImage(allImages[next]);
        return next;
      });
    }, 5000);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlaying, hasMultipleImages, allImages]);

  const pauseAutoPlay = () => setIsAutoPlaying(false);
  const resumeAutoPlay = () => setIsAutoPlaying(true);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopyLink = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: artifact.nameEn,
          url: window.location.href,
        });
        showToast("✓ Shared successfully!");
        return;
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          // fallback to copy
        }
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("✓ Link copied to clipboard!");
    } catch {
      showToast("✗ Failed to copy link");
    }
  };

  const handleDownloadInfoSheet = () => {
    const content = `
${artifact.nameEn}
${artifact.nameSo || ""} ${artifact.nameAr || ""}
Category: ${categoryName}
Era: ${artifact.era}
${artifact.foundAt ? `Found at: ${artifact.foundAt}` : ""}
${artifact.material ? `Material: ${artifact.material}` : ""}
${artifact.condition ? `Condition: ${artifact.condition}` : ""}

Description:
${artifact.description}

${artifact.provenance ? `Provenance:\n${artifact.provenance}\n` : ""}
${artifact.research ? `Research:\n${artifact.research}` : ""}
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${artifact.slug}-info.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("✓ Info sheet downloaded!");
  };

  const handleAddToResearchList = () => {
    const key = "researchList";
    const stored = localStorage.getItem(key);
    let list: string[] = stored ? JSON.parse(stored) : [];
    if (list.includes(artifact.slug)) {
      list = list.filter((slug) => slug !== artifact.slug);
      setIsBookmarked(false);
      showToast("✓ Removed from research list");
    } else {
      list.push(artifact.slug);
      setIsBookmarked(true);
      showToast("✓ Added to research list");
    }
    localStorage.setItem(key, JSON.stringify(list));
  };

  const relatedArtifacts = allArtifacts
    .filter(
      (a) =>
        (a.category === artifact.category && a.slug !== artifact.slug) ||
        a.relatedSlugs?.includes(artifact.slug)
    )
    .slice(0, 3);

  // Image navigation
  const goToImage = (index: number) => {
    setSelectedImageIndex(index);
    setSelectedImage(allImages[index]);
    pauseAutoPlay();
    setTimeout(resumeAutoPlay, 6000);
  };

  const nextImage = useCallback(() => {
    const next = (selectedImageIndex + 1) % allImages.length;
    goToImage(next);
  }, [selectedImageIndex, allImages.length]);

  const prevImage = useCallback(() => {
    const prev = (selectedImageIndex - 1 + allImages.length) % allImages.length;
    goToImage(prev);
  }, [selectedImageIndex, allImages.length]);

  // Lightbox
  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
    setSelectedImage(allImages[index]);
    setLightboxOpen(true);
    setZoomLevel(1);
    pauseAutoPlay();
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setZoomLevel(1);
    resumeAutoPlay();
  };

  const lightboxNext = useCallback(() => {
    setSelectedImageIndex((prev) => {
      const next = (prev + 1) % allImages.length;
      setSelectedImage(allImages[next]);
      setZoomLevel(1);
      return next;
    });
  }, [allImages]);

  const lightboxPrev = useCallback(() => {
    setSelectedImageIndex((prev) => {
      const prevIdx = (prev - 1 + allImages.length) % allImages.length;
      setSelectedImage(allImages[prevIdx]);
      setZoomLevel(1);
      return prevIdx;
    });
  }, [allImages]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") lightboxNext();
      if (e.key === "ArrowLeft") lightboxPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, lightboxNext, lightboxPrev]);

  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  return (
    <div className="bg-white text-charcoal">
      {/* Toast notification */}
      {toastMessage && (
        <div
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 px-5 py-3 rounded-full shadow-lg flex items-center gap-2 text-sm sm:text-base max-w-[90vw] sm:max-w-md animate-fade-in-out"
          style={{ backgroundColor: "var(--color-green, #4A7C59)", color: "white" }}
          role="status"
        >
          {toastMessage.startsWith("✓") ? (
            <FiCheck size={18} className="flex-shrink-0" />
          ) : (
            <FiCopy size={18} className="flex-shrink-0" />
          )}
          <span className="truncate">{toastMessage.replace("✓ ", "")}</span>
        </div>
      )}

      {/* Breadcrumb */}
      <div className="border-b border-green-100/60 bg-green-50/30">
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav className="flex flex-wrap items-center gap-1 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-green-700 hover:text-green-900 transition">Home</Link>
              <span className="text-green-300">/</span>
              <Link href="/collections" className="text-green-700 hover:text-green-900 transition">Collections</Link>
              <span className="text-green-300">/</span>
              <Link href={`/collections/${artifact.category}`} className="text-green-700 hover:text-green-900 transition">
                {categoryName}
              </Link>
              <span className="text-green-300">/</span>
              <span className="text-green-800/80 font-medium truncate max-w-[120px] sm:max-w-xs" aria-current="page">
                {artifact.nameEn}
              </span>
            </nav>
            <Link
              href={`/collections/${artifact.category}`}
              className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-900 transition shrink-0"
            >
              <FiArrowLeft size={14} /> Back to {categoryName}
            </Link>
          </div>
        </div>
      </div>

      {/* Hero with Carousel */}
      <section className="relative bg-gradient-to-r from-green-900 to-green-700 text-white py-12 md:py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left: Text */}
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-3 drop-shadow">
                {artifact.nameEn}
              </h1>
              {(artifact.nameSo || artifact.nameAr) && (
                <p className="text-lg text-amber-300/90 mb-4">
                  {artifact.nameSo} {artifact.nameAr && `| ${artifact.nameAr}`}
                </p>
              )}
              <div className="flex flex-wrap gap-4 text-sm sm:text-base text-green-50/80">
                <span className="flex items-center gap-1.5">
                  <FiCalendar size={16} /> {artifact.era}
                </span>
                <span className="flex items-center gap-1.5">
                  <FiTag size={16} /> {categoryName}
                </span>
                {artifact.foundAt && (
                  <span className="flex items-center gap-1.5">
                    <FiMapPin size={16} /> {artifact.foundAt}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  onClick={handleAddToResearchList}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-400 ${
                    isBookmarked
                      ? "bg-amber-500 text-white hover:bg-amber-600"
                      : "bg-white text-green-900 hover:bg-green-50"
                  }`}
                >
                  <FiBookmark size={16} />
                  {isBookmarked ? "In Research List" : "Add to Research List"}
                </button>
                <button
                  onClick={handleDownloadInfoSheet}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border-2 border-white/60 text-white hover:bg-white/10 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <FiDownload size={16} /> Info Sheet
                </button>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border-2 border-white/60 text-white hover:bg-white/10 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <FiShare2 size={16} /> Share
                </button>
              </div>
            </div>

            {/* Right: Carousel with dots and arrows */}
            <div
              className="relative h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden bg-black/20 shadow-xl border border-white/10"
              onMouseEnter={pauseAutoPlay}
              onMouseLeave={resumeAutoPlay}
            >
              {/* Image with fade transition */}
              <div className="relative w-full h-full transition-opacity duration-500 ease-in-out">
                <Image
                  key={selectedImage}
                  src={selectedImage}
                  alt={artifact.nameEn}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>

              {/* Image counter badge */}
              {hasMultipleImages && (
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
                  {selectedImageIndex + 1} / {allImages.length}
                </div>
              )}

              {/* Fullscreen button */}
              <button
                onClick={() => openLightbox(selectedImageIndex)}
                className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-black/70 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
                aria-label="Open fullscreen gallery"
              >
                <FiMaximize2 size={18} />
              </button>

              {/* Navigation arrows (only if multiple images) */}
              {hasMultipleImages && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/70 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
                    aria-label="Previous image"
                  >
                    <FiChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/70 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
                    aria-label="Next image"
                  >
                    <FiChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Dot indicators */}
              {hasMultipleImages && (
                <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex gap-2">
                  {allImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => goToImage(idx)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        idx === selectedImageIndex
                          ? "bg-white w-6"
                          : "bg-white/40 hover:bg-white/70"
                      }`}
                      aria-label={`Go to image ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main content: Tabs, description, related */}
      <div className="container-custom py-8 md:py-12 px-4 sm:px-6">
        {/* Tabs */}
        <div className="border-b border-green-100/60">
          <div className="flex flex-nowrap sm:flex-wrap gap-4 sm:gap-6 overflow-x-auto scrollbar-thin pb-0">
            <button
              onClick={() => setActiveTab("details")}
              className={`whitespace-nowrap pb-3 font-semibold transition text-sm sm:text-base ${
                activeTab === "details"
                  ? "border-b-2 border-amber-500 text-green-800"
                  : "text-gray-500 hover:text-green-700"
              }`}
            >
              Details
            </button>
            {artifact.provenance && (
              <button
                onClick={() => setActiveTab("provenance")}
                className={`whitespace-nowrap pb-3 font-semibold transition text-sm sm:text-base ${
                  activeTab === "provenance"
                    ? "border-b-2 border-amber-500 text-green-800"
                    : "text-gray-500 hover:text-green-700"
                }`}
              >
                Provenance
              </button>
            )}
            {artifact.research && (
              <button
                onClick={() => setActiveTab("research")}
                className={`whitespace-nowrap pb-3 font-semibold transition text-sm sm:text-base ${
                  activeTab === "research"
                    ? "border-b-2 border-amber-500 text-green-800"
                    : "text-gray-500 hover:text-green-700"
                }`}
              >
                Research
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 prose prose-sm sm:prose-base md:prose-lg max-w-none prose-p:text-gray-700 prose-headings:text-green-800">
          {activeTab === "details" && <p>{artifact.description}</p>}
          {activeTab === "provenance" && artifact.provenance && <p>{artifact.provenance}</p>}
          {activeTab === "research" && artifact.research && <p>{artifact.research}</p>}
        </div>

        {/* Additional metadata */}
        {(artifact.material || artifact.condition) && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-green-50/50 rounded-xl border border-green-100/60">
            {artifact.material && (
              <div className="flex items-start gap-3">
                <FiPackage className="mt-0.5 text-amber-600" size={18} />
                <div>
                  <p className="text-xs text-green-700/60 uppercase tracking-wide">Material</p>
                  <p className="font-medium text-sm sm:text-base text-green-900">{artifact.material}</p>
                </div>
              </div>
            )}
            {artifact.condition && (
              <div className="flex items-start gap-3">
                <FiCheckCircle className="mt-0.5 text-amber-600" size={18} />
                <div>
                  <p className="text-xs text-green-700/60 uppercase tracking-wide">Condition</p>
                  <p className="font-medium text-sm sm:text-base text-green-900">{artifact.condition}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Related Artifacts */}
        {relatedArtifacts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-green-800 mb-6">
              Related Artifacts
            </h2>
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {relatedArtifacts.map((rel) => (
                <div key={rel.slug} className="transform transition duration-300 hover:scale-[1.02]">
                  <ArtifactCard
                    id={rel.slug}
                    name={rel.nameEn}
                    category={rel.category}
                    image={rel.image}
                    description={rel.description}
                    era={rel.era}
                    showDetailsButton={true}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-2 sm:p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery lightbox"
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] bg-transparent"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex justify-center items-center overflow-auto max-h-[85vh]">
              <div
                ref={lightboxImageRef}
                style={{
                  transform: `scale(${zoomLevel})`,
                  transition: "transform 0.2s ease",
                  cursor: zoomLevel > 1 ? "grab" : "default",
                }}
              >
                <Image
                  src={selectedImage}
                  alt={`${artifact.nameEn} - full view`}
                  width={1200}
                  height={900}
                  className="object-contain max-h-[85vh] w-auto"
                  draggable={false}
                />
              </div>
            </div>

            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={() => setZoomLevel((prev) => Math.min(prev + 0.25, 3))}
                className="bg-white/20 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-white/40 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
                aria-label="Zoom in"
              >
                <FiMaximize2 size={20} />
              </button>
              <button
                onClick={() => setZoomLevel((prev) => Math.max(prev - 0.25, 1))}
                className="bg-white/20 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-white/40 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
                aria-label="Zoom out"
              >
                <FiMaximize2 size={20} className="rotate-180" />
              </button>
              <button
                onClick={closeLightbox}
                className="bg-white/20 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-white/40 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
                aria-label="Close lightbox"
              >
                <FiX size={20} />
              </button>
            </div>

            {allImages.length > 1 && (
              <>
                <button
                  onClick={lightboxPrev}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/70 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
                  aria-label="Previous image"
                >
                  <FiChevronLeft size={24} />
                </button>
                <button
                  onClick={lightboxNext}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/70 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
                  aria-label="Next image"
                >
                  <FiChevronRight size={24} />
                </button>
              </>
            )}

            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-xs sm:text-sm bg-black/60 px-3 py-1.5 rounded-full flex gap-3 whitespace-nowrap">
              <span>{selectedImageIndex + 1} / {allImages.length}</span>
              <span className="hidden xs:inline">•</span>
              <span className="hidden xs:inline">Click outside to close • ← → to navigate</span>
              <span className="xs:hidden">← →</span>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateX(-50%) translateY(10px); }
          15% { opacity: 1; transform: translateX(-50%) translateY(0); }
          85% { opacity: 1; transform: translateX(-50%) translateY(0); }
          100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
        }
        .animate-fade-in-out {
          animation: fadeInOut 3s ease-in-out forwards;
        }
        .scrollbar-thin::-webkit-scrollbar {
          height: 4px;
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: #e5e7eb;
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #9ca3af;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}