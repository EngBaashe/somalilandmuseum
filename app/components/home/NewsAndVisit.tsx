"use client";

import Link from "next/link";
import { FiArrowRight, FiCalendar, FiMapPin, FiClock } from "react-icons/fi";
import { useLanguage } from "@/app/components/LanguageProvider";

const newsItems = [
  {
    date: "15 Mar 2025",
    title: "New Exhibition: Ancient Rock Art of Laas Geel",
    excerpt: "Discover the newly restored gallery showcasing prehistoric paintings dating back 5,000 years.",
  },
  {
    date: "1 Mar 2025",
    title: "International Museum Day Celebration",
    excerpt: "Join us for free entry, guided tours, and cultural performances on May 18th.",
  },
  {
    date: "20 Feb 2025",
    title: "Museum Receives International Conservation Grant",
    excerpt: "Funds will support preservation of rare manuscripts and textiles.",
  },
];

export default function NewsAndVisit() {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-800 mb-3">
            Stay Connected
          </h2>
          <div className="w-20 h-1 bg-red-500 mx-auto rounded-full" />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* News Card */}
          <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col border border-gray-100">
            <div className="bg-green-800 px-6 py-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <FiCalendar className="text-white text-lg" />
              </div>
              <h2 className="text-xl font-serif font-bold text-white">
                Latest News
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[500px] custom-scrollbar">
              <div className="p-6 md:p-8 space-y-5">
                {newsItems.map((item, idx) => (
                  <div
                    key={idx}
                    className={`pb-5 ${idx !== newsItems.length - 1 ? "border-b border-gray-100" : ""}`}
                  >
                    <div className="inline-flex items-center gap-1.5 mb-2 px-3 py-1 bg-red-50 rounded-full">
                      <FiCalendar className="text-red-500 text-xs" />
                      <span className="text-red-600 text-xs font-semibold">{item.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-3">
                      {item.excerpt}
                    </p>
                    <Link
                      href="/news"
                      className="inline-flex items-center gap-1 text-green-700 font-semibold text-sm hover:gap-2 transition-all"
                    >
                      Read more <FiArrowRight className="text-xs" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-gray-100 bg-white">
              <Link
                href="/news"
                className="btn-primary text-sm inline-flex items-center justify-center gap-2 w-full py-3 rounded-full"
              >
                All News <FiArrowRight />
              </Link>
            </div>
          </div>

          {/* Visit CTA */}
          <div className="relative rounded-2xl bg-gradient-to-br from-green-800 to-green-900 text-white shadow-lg overflow-hidden flex flex-col">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-20"
              style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
            />
            <div
              className="absolute inset-0 opacity-5 pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M12 2L15 9H22L16 14L19 21L12 16.5L5 21L8 14L2 9H9L12 2Z'/%3E%3C/svg%3E")`,
                backgroundRepeat: "repeat",
                backgroundSize: "1.5rem",
              }}
            />

            <div className="relative z-10 p-8 md:p-10 flex flex-col flex-1">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-white/15 rounded-full">
                  <FiMapPin className="text-white/80 text-sm" />
                  <span className="text-white/90 text-sm font-medium">
                    Main Road, Hargeisa
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3 leading-tight">
                  Plan Your Visit Today
                </h2>
                <p className="text-white/80 leading-relaxed">
                  Experience the rich history and culture of Somaliland firsthand.
                  We look forward to welcoming you.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <p className="font-semibold flex items-center gap-2 mb-2 text-sm uppercase tracking-wide text-white/70">
                    <FiClock className="text-white" /> Hours
                  </p>
                  <p className="text-sm leading-relaxed">
                    Tue–Sat: 9am–5pm<br />
                    Sun: 12pm–5pm<br />
                    <span className="text-white/50">Mon: Closed</span>
                  </p>
                </div>
                <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <p className="font-semibold flex items-center gap-2 mb-2 text-sm uppercase tracking-wide text-white/70">
                    <FiMapPin className="text-white" /> Find Us
                  </p>
                  <p className="text-sm leading-relaxed">
                    Main Road<br />
                    Hargeisa<br />
                    <span className="text-white/50">Somaliland</span>
                  </p>
                </div>
              </div>

              <ul className="mb-8 space-y-2.5 flex-1">
                {[
                  "Guided tours available daily (10am, 12pm, 2pm)",
                  "Special rates for students & groups (10+ people)",
                  "Fully accessible facilities (wheelchair friendly)",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/visit"
                  className="flex-1 text-center bg-white text-green-800 font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-[1.02] shadow-md"
                >
                  Plan Your Visit
                </Link>
                <Link
                  href="/visit/location"
                  className="flex-1 text-center border border-white/50 text-white font-semibold py-3 px-6 rounded-full hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  <FiMapPin className="text-sm" /> Get Directions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}