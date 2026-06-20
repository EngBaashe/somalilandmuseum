"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { useLanguage } from "@/app/components/LanguageProvider";
import ArtifactCard from "@/app/components/ArtifactCard";

interface Artifact {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  era: string;
}

interface FeaturedArtifactsProps {
  artifacts: Artifact[];
}

export default function FeaturedArtifacts({ artifacts }: FeaturedArtifactsProps) {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green mb-3">
            {t("featured.title")}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover some of the most significant pieces from our collection
          </p>
          <div className="mx-auto mt-4 h-1 w-20 bg-red" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {artifacts.map((artifact) => (
            <ArtifactCard key={artifact.id} {...artifact} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/collections" className="btn-primary inline-flex">
            {t("featured.viewAll")} <FiArrowRight className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}