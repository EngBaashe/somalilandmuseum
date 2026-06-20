"use client";

import Link from "next/link";
import { FiArrowRight, FiBookOpen, FiMic, FiGrid } from "react-icons/fi";
import { useLanguage } from "@/app/components/LanguageProvider";

export default function ExploreMore() {
  const { t } = useLanguage();

  const items = [
    {
      href: "/collections/library",
      icon: FiBookOpen,
      titleKey: "explore.libraryTitle",
      descKey: "explore.libraryDesc",
      ctaKey: "explore.libraryCta",
    },
    {
      href: "/collections/oral-history",
      icon: FiMic,
      titleKey: "explore.oralTitle",
      descKey: "explore.oralDesc",
      ctaKey: "explore.oralCta",
    },
    {
      href: "/collections",
      icon: FiGrid,
      titleKey: "explore.allTitle",
      descKey: "explore.allDesc",
      ctaKey: "explore.allCta",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green mb-3">
            Explore Our Collections
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Dive deeper into Somaliland's heritage through our archives, oral histories, and publications.
          </p>
          <div className="mx-auto mt-4 h-1 w-20 bg-red" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                href={item.href}
                className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-2"
              >
                <div className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto bg-red/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-red/20 transition">
                    <Icon className="text-red text-3xl" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-green-800 mb-2">
                    {t(item.titleKey)}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{t(item.descKey)}</p>
                  <span className="inline-flex items-center gap-2 text-red-600 font-semibold group-hover:gap-3 transition-all">
                    {t(item.ctaKey)} <FiArrowRight size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}