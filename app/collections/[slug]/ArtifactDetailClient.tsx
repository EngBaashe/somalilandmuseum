"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  FiDownload, FiShare2, FiMapPin, FiCalendar, FiTag, 
  FiCheck, FiCopy, FiBookmark, FiArrowLeft, FiMaximize2, FiX 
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

export default function ArtifactDetailClient({ artifact, allArtifacts }: ArtifactDetailClientProps) {
  const [activeTab, setActiveTab] = useState<"details" | "provenance" | "research">("details");
  const [selectedImage, setSelectedImage] = useState(artifact.image);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const categoryName = artifact.category.charAt(0).toUpperCase() + artifact.category.slice(1);
  const allImages = artifact.images ? [artifact.image, ...artifact.images] : [artifact.image];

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
      list = list.filter(slug => slug !== artifact.slug);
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
    .filter(a => (a.category === artifact.category && a.slug !== artifact.slug) || a.relatedSlugs?.includes(artifact.slug))
    .slice(0, 3);

  // Lightbox handlers
  const openLightbox = () => setLightboxOpen(true);
  const closeLightbox = () => {
    setLightboxOpen(false);
    setZoomLevel(1);
  };
  const zoomIn = () => setZoomLevel(prev => Math.min(prev + 0.25, 3));
  const zoomOut = () => setZoomLevel(prev => Math.max(prev - 0.25, 1));

  return (
    <div className="bg-white text-charcoal pt-[70px]">
      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-deep-green text-white px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 text-sm sm:text-base whitespace-nowrap sm:whitespace-normal max-w-[90vw] sm:max-w-md animate-fade-in-out">
          {toastMessage.startsWith("✓") ? <FiCheck size={16} /> : <FiCopy size={16} />}
          <span>{toastMessage.replace("✓ ", "")}</span>
        </div>
      )}

      {/* Breadcrumb + Back Button */}
      <div className="container-custom py-4 text-sm border-b border-beige/20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1">
            <Link href="/" className="hover:text-gold">Home</Link>
            <span>/</span>
            <Link href="/collections" className="hover:text-gold">Collections</Link>
            <span>/</span>
            <Link href={`/collections/${artifact.category}`} className="hover:text-gold">{categoryName}</Link>
            <span>/</span>
            <span className="text-gold truncate">{artifact.nameEn}</span>
          </div>
          <Link
            href={`/collections/${artifact.category}`}
            className="inline-flex items-center gap-1 text-sm text-charcoal/70 hover:text-gold transition"
          >
            <FiArrowLeft size={14} /> Back to {categoryName}
          </Link>
        </div>
      </div>

      <div className="container-custom py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Image gallery with zoom */}
          <div>
            <div className="relative h-80 sm:h-96 md:h-[450px] rounded-xl overflow-hidden bg-beige/10 border border-beige/20 group cursor-pointer">
              <Image
                key={selectedImage}
                src={selectedImage}
                alt={artifact.nameEn}
                fill
                className="object-contain p-4 transition-opacity duration-300"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <button
                onClick={openLightbox}
                className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                aria-label="Zoom image"
              >
                <FiMaximize2 size={18} />
              </button>
            </div>
            {allImages.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-2 scrollbar-thin">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 transition-all duration-200 ${
                      selectedImage === img
                        ? "border-gold ring-2 ring-gold/30"
                        : "border-transparent hover:border-gold/50"
                    }`}
                  >
                    <Image src={img} alt={`View ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details panel (unchanged) */}
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-deep-green mb-3">
              {artifact.nameEn}
            </h1>
            {artifact.nameSo && (
              <p className="text-sm text-gold font-medium mb-4">
                {artifact.nameSo} {artifact.nameAr && `| ${artifact.nameAr}`}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-beige/10 rounded-xl mb-6">
              <div className="flex items-start gap-3">
                <FiCalendar className="text-gold mt-0.5" />
                <div>
                  <p className="text-xs text-charcoal/50 uppercase">Era</p>
                  <p className="font-medium">{artifact.era}</p>
                </div>
              </div>
              {artifact.foundAt && (
                <div className="flex items-start gap-3">
                  <FiMapPin className="text-gold mt-0.5" />
                  <div>
                    <p className="text-xs text-charcoal/50 uppercase">Found at</p>
                    <p className="font-medium">{artifact.foundAt}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <FiTag className="text-gold mt-0.5" />
                <div>
                  <p className="text-xs text-charcoal/50 uppercase">Category</p>
                  <p className="font-medium">{categoryName}</p>
                </div>
              </div>
              {artifact.material && (
                <div className="flex items-start gap-3">
                  <div className="w-4 text-gold text-center">📦</div>
                  <div>
                    <p className="text-xs text-charcoal/50 uppercase">Material</p>
                    <p className="font-medium">{artifact.material}</p>
                  </div>
                </div>
              )}
              {artifact.condition && (
                <div className="flex items-start gap-3">
                  <div className="w-4 text-gold text-center">✓</div>
                  <div>
                    <p className="text-xs text-charcoal/50 uppercase">Condition</p>
                    <p className="font-medium">{artifact.condition}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleAddToResearchList}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition shadow-sm ${
                  isBookmarked
                    ? "bg-gold text-deep-green"
                    : "bg-green text-white hover:bg-green/90"
                }`}
              >
                <FiBookmark size={16} />
                {isBookmarked ? "In Research List" : "Add to Research List"}
              </button>
              <button
                onClick={handleDownloadInfoSheet}
                className="border border-green text-green px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-green/10 transition"
              >
                <FiDownload size={16} /> Info Sheet
              </button>
              <button
                onClick={handleCopyLink}
                className="border border-beige/50 text-charcoal/70 px-5 py-2.5 rounded-full text-sm flex items-center gap-2 hover:bg-beige/20 transition"
              >
                <FiCopy size={16} /> Share
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12 border-t border-beige/30 pt-8">
          <div className="flex flex-wrap gap-6 border-b border-beige/20">
            <button
              onClick={() => setActiveTab("details")}
              className={`pb-3 font-semibold transition ${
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
                className={`pb-3 font-semibold transition ${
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
                className={`pb-3 font-semibold transition ${
                  activeTab === "research"
                    ? "text-gold border-b-2 border-gold"
                    : "text-charcoal/60 hover:text-gold"
                }`}
              >
                Research
              </button>
            )}
          </div>
          <div className="mt-6 prose prose-lg max-w-none prose-headings:text-deep-green prose-p:text-charcoal/80">
            {activeTab === "details" && <p>{artifact.description}</p>}
            {activeTab === "provenance" && artifact.provenance && <p>{artifact.provenance}</p>}
            {activeTab === "research" && artifact.research && <p>{artifact.research}</p>}
          </div>
        </div>

        {/* Related Artifacts */}
        {relatedArtifacts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-deep-green mb-6">
              Related Artifacts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex justify-center">
              <div style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.2s ease' }}>
                <Image
                  src={selectedImage}
                  alt={artifact.nameEn}
                  width={1200}
                  height={900}
                  className="object-contain max-h-[85vh] w-auto"
                />
              </div>
            </div>
            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={zoomIn}
                className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/40 transition"
                aria-label="Zoom in"
              >
                <FiMaximize2 size={20} />
              </button>
              <button
                onClick={zoomOut}
                className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/40 transition"
                aria-label="Zoom out"
              >
                <FiMaximize2 size={20} className="rotate-180" />
              </button>
              <button
                onClick={closeLightbox}
                className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/40 transition"
                aria-label="Close"
              >
                <FiX size={20} />
              </button>
            </div>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black/50 px-3 py-1 rounded-full">
              Click outside to close • Use + / - to zoom
            </div>
          </div>
        </div>
      )}

      {/* Animation styles */}
      <style jsx>{`
        .animate-fade-in-out {
          animation: fadeInOut 3s ease-in-out;
        }
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateX(-50%) translateY(10px); }
          15% { opacity: 1; transform: translateX(-50%) translateY(0); }
          85% { opacity: 1; transform: translateX(-50%) translateY(0); }
          100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
        }
      `}</style>
    </div>
  );
}