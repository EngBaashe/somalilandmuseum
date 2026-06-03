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

  // Lightbox navigation & keyboard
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
    <div
      className="bg-white text-black pt-[70px]"
      style={{ backgroundColor: "var(--color-white, #FFFFFF)", color: "var(--color-black, #000000)" }}
    >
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

      {/* Breadcrumb + Back Button */}
      <div className="container-custom py-3 sm:py-4 text-sm border-b border-gray-200">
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
            <Link href={`/collections/${artifact.category}`} className="hover:opacity-70 transition" style={{ color: "var(--color-green, #4A7C59)" }}>
              {categoryName}
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600 truncate max-w-[150px] sm:max-w-xs" aria-current="page">
              {artifact.nameEn}
            </span>
          </nav>
          <Link
            href={`/collections/${artifact.category}`}
            className="inline-flex items-center gap-1 text-sm text-gray-600 hover:opacity-70 transition shrink-0"
            style={{ color: "var(--color-green, #4A7C59)" }}
          >
            <FiArrowLeft size={14} /> Back to {categoryName}
          </Link>
        </div>
      </div>

      <div className="container-custom py-6 sm:py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Image gallery */}
          <div>
            <div className="relative h-72 xs:h-80 sm:h-96 md:h-[450px] rounded-xl overflow-hidden bg-gray-100 border border-gray-200 group cursor-pointer">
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
                className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-green"
                aria-label="Open fullscreen gallery"
              >
                <FiMaximize2 size={18} />
              </button>
            </div>

            {/* Thumbnails */}
            {allImages.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-2 scrollbar-thin snap-x">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedImage(img);
                      setSelectedImageIndex(idx);
                    }}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-md overflow-hidden border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green ${
                      selectedImage === img
                        ? "border-green ring-2 ring-green/30"
                        : "border-transparent hover:border-green/50"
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
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-2" style={{ color: "var(--color-green, #4A7C59)" }}>
              {artifact.nameEn}
            </h1>
            {(artifact.nameSo || artifact.nameAr) && (
              <p className="text-sm font-medium mb-4" style={{ color: "var(--color-red, #C8102E)" }}>
                {artifact.nameSo} {artifact.nameAr && `| ${artifact.nameAr}`}
              </p>
            )}

            <div className="grid grid-cols-1 xs:grid-cols-2 gap-4 p-4 sm:p-5 bg-gray-50 rounded-xl mb-6">
              <div className="flex items-start gap-3">
                <FiCalendar className="mt-0.5 flex-shrink-0" style={{ color: "var(--color-red, #C8102E)" }} size={18} />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Era</p>
                  <p className="font-medium text-sm sm:text-base text-black">{artifact.era}</p>
                </div>
              </div>
              {artifact.foundAt && (
                <div className="flex items-start gap-3">
                  <FiMapPin className="mt-0.5 flex-shrink-0" style={{ color: "var(--color-red, #C8102E)" }} size={18} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Found at</p>
                    <p className="font-medium text-sm sm:text-base text-black">{artifact.foundAt}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <FiTag className="mt-0.5 flex-shrink-0" style={{ color: "var(--color-red, #C8102E)" }} size={18} />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Category</p>
                  <p className="font-medium text-sm sm:text-base text-black">{categoryName}</p>
                </div>
              </div>
              {artifact.material && (
                <div className="flex items-start gap-3">
                  <FiPackage className="mt-0.5 flex-shrink-0" style={{ color: "var(--color-red, #C8102E)" }} size={18} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Material</p>
                    <p className="font-medium text-sm sm:text-base text-black">{artifact.material}</p>
                  </div>
                </div>
              )}
              {artifact.condition && (
                <div className="flex items-start gap-3">
                  <FiCheckCircle className="mt-0.5 flex-shrink-0" style={{ color: "var(--color-red, #C8102E)" }} size={18} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Condition</p>
                    <p className="font-medium text-sm sm:text-base text-black">{artifact.condition}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleAddToResearchList}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green ${
                  isBookmarked
                    ? "bg-green text-white"
                    : "bg-green text-white hover:opacity-90"
                }`}
                style={{ backgroundColor: "var(--color-green, #4A7C59)" }}
              >
                <FiBookmark size={16} />
                {isBookmarked ? "In Research List" : "Add to Research List"}
              </button>
              <button
                onClick={handleDownloadInfoSheet}
                className="border px-4 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-green/10 transition focus:outline-none focus:ring-2 focus:ring-green"
                style={{ borderColor: "var(--color-green, #4A7C59)", color: "var(--color-green, #4A7C59)" }}
              >
                <FiDownload size={16} /> Info Sheet
              </button>
              <button
                onClick={handleCopyLink}
                className="border border-gray-300 text-gray-700 px-4 py-2.5 rounded-full text-sm flex items-center gap-2 hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-green"
              >
                <FiShare2 size={16} /> Share
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12 border-t border-gray-200 pt-8">
          <div className="flex flex-nowrap sm:flex-wrap gap-4 sm:gap-6 overflow-x-auto border-b border-gray-200 pb-0 scrollbar-thin">
            <button
              onClick={() => setActiveTab("details")}
              className={`whitespace-nowrap pb-3 font-semibold transition text-sm sm:text-base ${
                activeTab === "details"
                  ? "border-b-2 border-green text-green"
                  : "text-gray-500 hover:text-green"
              }`}
            >
              Details
            </button>
            {artifact.provenance && (
              <button
                onClick={() => setActiveTab("provenance")}
                className={`whitespace-nowrap pb-3 font-semibold transition text-sm sm:text-base ${
                  activeTab === "provenance"
                    ? "border-b-2 border-green text-green"
                    : "text-gray-500 hover:text-green"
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
                    ? "border-b-2 border-green text-green"
                    : "text-gray-500 hover:text-green"
                }`}
              >
                Research
              </button>
            )}
          </div>
          <div className="mt-6 prose prose-sm sm:prose-base md:prose-lg max-w-none prose-p:text-gray-700 prose-headings:text-green">
            {activeTab === "details" && <p>{artifact.description}</p>}
            {activeTab === "provenance" && artifact.provenance && <p>{artifact.provenance}</p>}
            {activeTab === "research" && artifact.research && <p>{artifact.research}</p>}
          </div>
        </div>

        {/* Related Artifacts */}
        {relatedArtifacts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold mb-6" style={{ color: "var(--color-green, #4A7C59)" }}>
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
                onClick={zoomIn}
                className="bg-white/20 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-white/40 transition focus:outline-none focus:ring-2 focus:ring-green"
                aria-label="Zoom in"
              >
                <FiMaximize2 size={20} />
              </button>
              <button
                onClick={zoomOut}
                className="bg-white/20 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-white/40 transition focus:outline-none focus:ring-2 focus:ring-green"
                aria-label="Zoom out"
              >
                <FiMaximize2 size={20} className="rotate-180" />
              </button>
              <button
                onClick={closeLightbox}
                className="bg-white/20 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-white/40 transition focus:outline-none focus:ring-2 focus:ring-green"
                aria-label="Close lightbox"
              >
                <FiX size={20} />
              </button>
            </div>

            {allImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/70 transition focus:outline-none focus:ring-2 focus:ring-green"
                  aria-label="Previous image"
                >
                  <FiChevronLeft size={24} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/70 transition focus:outline-none focus:ring-2 focus:ring-green"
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