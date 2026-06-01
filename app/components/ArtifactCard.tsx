// app/components/ArtifactCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

interface ArtifactCardProps {
  id: string | number;
  name: string;
  category: string;
  image: string;
  description: string;
  era?: string;
  showDetailsButton?: boolean;
}

export default function ArtifactCard({ 
  id, 
  name, 
  category, 
  image, 
  description, 
  era,
  showDetailsButton = true 
}: ArtifactCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-beige/30">
      <div className="relative h-64 w-full overflow-hidden bg-beige/20">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {era && (
          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full font-mono">
            {era}
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-red group-hover:text-green transition-colors">
            {category}
          </span>
        </div>
        <h3 className="text-xl font-serif font-bold text-deep-green mb-2 line-clamp-1 group-hover:text-green transition-colors">
          {name}
        </h3>
        <p className="text-charcoal/70 text-sm line-clamp-2 mb-4">
          {description}
        </p>
        {showDetailsButton && (
          <Link 
            href={`/collections/${id}`} 
            className="inline-flex items-center gap-1 text-green font-semibold text-sm hover:gap-2 transition-all group/link"
          >
            View Details 
            <FiArrowRight className="text-xs transition-transform group-hover/link:translate-x-1" />
          </Link>
        )}
      </div>
    </div>
  );
}