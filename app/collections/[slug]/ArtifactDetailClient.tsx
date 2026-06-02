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
  const lightboxImageRef = useRef<HTMLDivElement>(null);

  const categoryName = artifact.category.charAt(0).toUpperCase() + artifact.category.slice(1);
  const allImages = artifact.images ? [artifact.image, ...artifact.images] : [artifact.image];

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

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopyLink = async () => {
    // Use Web Share API if available (mobile)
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
    // Fallback: copy to clipboard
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

  // ----- Lightbox navigation & keyboard -----
  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
    setSelectedImage(allImages[index]);
    setLightboxOpen(true);
    setZoomLevel(1);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setZoomLevel(1);
  };

  const nextImage = useCallback(() => {
    setSelectedImageIndex((prev) => {
      const next = (prev + 1) % allImages.length;
      setSelectedImage(allImages[next]);
      setZoomLevel(1);
      return next;
    });
  }, [allImages]);

  const prevImage = useCallback(() => {
    setSelectedImageIndex((prev) => {
      const prevIdx = (prev - 1 + allImages.length) % allImages.length;
      setSelectedImage(allImages[prevIdx]);
      setZoomLevel(1);
      return prevIdx;
    });
  }, [allImages]);

  const zoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 3));
  const zoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 1));

  // Keyboard events for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, nextImage, prevImage]);

  // Prevent body scroll when lightbox open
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
    <div className="bg-white text-charcoal pt-[70px]">
      {/* Toast notification */}
      {toastMessage && (
        <div
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-deep-green text-white px-5 py-3 rounded-full shadow-lg flex items-center gap-2 text-sm sm:text-base max-w-[90vw] sm:max-w-md animate-fade-in-out"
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

      {/* Breadcrumb + Back Button */}
      <div className="container-custom py-3 sm:py-4 text-sm border-b border-beige/20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap items-center gap-1 text-xs sm:text-sm" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-gold transition">Home</Link>
            <span className="text-beige">/</span>
            <Link href="/collections" className="hover:text-gold transition">Collections</Link>
            <span className="text-beige">/</span>
            <Link href={`/collections/${artifact.category}`} className="hover:text-gold transition">
              {categoryName}
            </Link>
            <span className="text-beige">/</span>
            <span className="text-gold truncate max-w-[150px] sm:max-w-xs" aria-current="page">
              {artifact.nameEn}
            </span>
          </nav>
          <Link
            href={`/collections/${artifact.category}`}
            className="inline-flex items-center gap-1 text-sm text-charcoal/70 hover:text-gold transition shrink-0"
          >
            <FiArrowLeft size={14} /> Back to {categoryName}
          </Link>
        </div>
      </div>

      <div className="container-custom py-6 sm:py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Image gallery */}
          <div>
            <div className="relative h-72 xs:h-80 sm:h-96 md:h-[450px] rounded-xl overflow-hidden bg-beige/10 border border-beige/20 group cursor-pointer">
              <Image
                key={selectedImage}
                src={selectedImage}
                alt={artifact.nameEn}
                fill
                className="object-contain p-3 sm:p-4 transition-opacity duration-300"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <button
                onClick={() => openLightbox(selectedImageIndex)}
                className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Open fullscreen gallery"
              >
                <FiMaximize2 size={18} />
              </button>
            </div>

            {/* Thumbnails - horizontal scroll on mobile */}
            {allImages.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-2 scrollbar-thin snap-x">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedImage(img);
                      setSelectedImageIndex(idx);
                    }}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-md overflow-hidden border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold ${
                      selectedImage === img
                        ? "border-gold ring-2 ring-gold/30"
                        : "border-transparent hover:border-gold/50"
                    }`}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <Image src={img} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details panel */}
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-deep-green mb-2">
              {artifact.nameEn}
            </h1>
            {(artifact.nameSo || artifact.nameAr) && (
              <p className="text-sm text-gold font-medium mb-4">
                {artifact.nameSo} {artifact.nameAr && `| ${artifact.nameAr}`}
              </p>
            )}

            <div className="grid grid-cols-1 xs:grid-cols-2 gap-4 p-4 sm:p-5 bg-beige/10 rounded-xl mb-6">
              <div className="flex items-start gap-3">
                <FiCalendar className="text-gold mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <p className="text-xs text-charcoal/50 uppercase tracking-wide">Era</p>
                  <p className="font-medium text-sm sm:text-base">{artifact.era}</p>
                </div>
              </div>
              {artifact.foundAt && (
                <div className="flex items-start gap-3">
                  <FiMapPin className="text-gold mt-0.5 flex-shrink-0" size={18} />
                  <div>
                    <p className="text-xs text-charcoal/50 uppercase tracking-wide">Found at</p>
                    <p className="font-medium text-sm sm:text-base">{artifact.foundAt}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <FiTag className="text-gold mt-0.5 flex-shrink-0" size={18} />
                <div>
                  <p className="text-xs text-charcoal/50 uppercase tracking-wide">Category</p>
                  <p className="font-medium text-sm sm:text-base">{categoryName}</p>
                </div>
              </div>
              {artifact.material && (
                <div className="flex items-start gap-3">
                  <FiPackage className="text-gold mt-0.5 flex-shrink-0" size={18} />
                  <div>
                    <p className="text-xs text-charcoal/50 uppercase tracking-wide">Material</p>
                    <p className="font-medium text-sm sm:text-base">{artifact.material}</p>
                  </div>
                </div>
              )}
              {artifact.condition && (
                <div className="flex items-start gap-3">
                  <FiCheckCircle className="text-gold mt-0.5 flex-shrink-0" size={18} />
                  <div>
                    <p className="text-xs text-charcoal/50 uppercase tracking-wide">Condition</p>
                    <p className="font-medium text-sm sm:text-base">{artifact.condition}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleAddToResearchList}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold ${
                  isBookmarked
                    ? "bg-gold text-deep-green hover:bg-gold/90"
                    : "bg-green text-white hover:bg-green/90"
                }`}
              >
                <FiBookmark size={16} />
                {isBookmarked ? "In Research List" : "Add to Research List"}
              </button>
              <button
                onClick={handleDownloadInfoSheet}
                className="border border-green text-green px-4 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-green/10 transition focus:outline-none focus:ring-2 focus:ring-green"
              >
                <FiDownload size={16} /> Info Sheet
              </button>
              <button
                onClick={handleCopyLink}
                className="border border-beige/50 text-charcoal/70 px-4 py-2.5 rounded-full text-sm flex items-center gap-2 hover:bg-beige/20 transition focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <FiShare2 size={16} /> Share
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12 border-t border-beige/30 pt-8">
          <div className="flex flex-nowrap sm:flex-wrap gap-4 sm:gap-6 overflow-x-auto border-b border-beige/20 pb-0 scrollbar-thin">
            <button
              onClick={() => setActiveTab("details")}
              className={`whitespace-nowrap pb-3 font-semibold transition text-sm sm:text-base ${
                activeTab === "details"
                  ? "text-gold border-b-2 border-gold"
                  : "text-charcoal/60 hover:text-gold"
              }`}
            >
              Details
            </button>
            {artifact.provenance && (
              <button
                onClick={() => setActiveTab("provenance")}
                className={`whitespace-nowrap pb-3 font-semibold transition text-sm sm:text-base ${
                  activeTab === "provenance"
                    ? "text-gold border-b-2 border-gold"
                    : "text-charcoal/60 hover:text-gold"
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
                    ? "text-gold border-b-2 border-gold"
                    : "text-charcoal/60 hover:text-gold"
                }`}
              >
                Research
              </button>
            )}
          </div>
          <div className="mt-6 prose prose-sm sm:prose-base md:prose-lg max-w-none prose-headings:text-deep-green prose-p:text-charcoal/80">
            {activeTab === "details" && <p>{artifact.description}</p>}
            {activeTab === "provenance" && artifact.provenance && <p>{artifact.provenance}</p>}
            {activeTab === "research" && artifact.research && <p>{artifact.research}</p>}
          </div>
        </div>

        {/* Related Artifacts */}
        {relatedArtifacts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-deep-green mb-6">
              Related Artifacts
            </h2>
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {relatedArtifacts.map((rel) => (
                <ArtifactCard
                  key={rel.slug}
                  id={rel.slug}
                  name={rel.nameEn}
                  category={rel.category}
                  image={rel.image}
                  description={rel.description}
                  era={rel.era}
                  showDetailsButton={true}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal with gallery navigation */}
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
            {/* Main image container with zoom & pan */}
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

            {/* Controls */}
            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={zoomIn}
                className="bg-white/20 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-white/40 transition focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Zoom in"
              >
                <FiMaximize2 size={20} />
              </button>
              <button
                onClick={zoomOut}
                className="bg-white/20 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-white/40 transition focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Zoom out"
              >
                <FiMaximize2 size={20} className="rotate-180" />
              </button>
              <button
                onClick={closeLightbox}
                className="bg-white/20 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-white/40 transition focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Close lightbox"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* Navigation arrows (only if more than one image) */}
            {allImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/70 transition focus:outline-none focus:ring-2 focus:ring-gold"
                  aria-label="Previous image"
                >
                  <FiChevronLeft size={24} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/70 transition focus:outline-none focus:ring-2 focus:ring-gold"
                  aria-label="Next image"
                >
                  <FiChevronRight size={24} />
                </button>
              </>
            )}

            {/* Image counter & hint */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-xs sm:text-sm bg-black/60 px-3 py-1.5 rounded-full flex gap-3 whitespace-nowrap">
              <span>
                {selectedImageIndex + 1} / {allImages.length}
              </span>
              <span className="hidden xs:inline">•</span>
              <span className="hidden xs:inline">Click outside to close • ← → to navigate</span>
              <span className="xs:hidden">← →</span>
            </div>
          </div>
        </div>
      )}

      {/* Tailwind custom animation */}
      <style jsx global>{`
        @keyframes fadeInOut {
          0% {
            opacity: 0;
            transform: translateX(-50%) translateY(10px);
          }
          15% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
          85% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateX(-50%) translateY(-10px);
          }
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
          background: #c0a080;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}