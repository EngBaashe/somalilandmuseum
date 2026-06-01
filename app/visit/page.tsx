"use client";

import Link from "next/link";
import { FiClock, FiMapPin, FiDollarSign, FiArrowRight, FiInfo } from "react-icons/fi";

export default function VisitOverviewPage() {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section with Background Image */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-700 text-white py-12 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Plan Your Visit</h1>
            <div className="w-16 h-0.5 bg-red-400 mx-auto mb-4" />
            <p className="text-green-50">Everything you need to know before you arrive</p>
          </div>
        </div>
      </section>

      <div className="container-custom py-10 md:py-12">
        {/* Three card links */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Link
            href="/visit/hours"
            className="group bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition hover:-translate-y-1"
          >
            <FiClock className="text-red-500 text-4xl mb-4" />
            <h2 className="text-xl font-serif font-bold text-green-800 mb-2">Opening Hours</h2>
            <p className="text-gray-600 text-sm mb-3">Tuesday–Sunday, closed Mondays</p>
            <span className="inline-flex items-center text-red-600 text-sm font-medium group-hover:underline">
              View hours <FiArrowRight className="ml-1" />
            </span>
          </Link>

          <Link
            href="/visit/location"
            className="group bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition hover:-translate-y-1"
          >
            <FiMapPin className="text-red-500 text-4xl mb-4" />
            <h2 className="text-xl font-serif font-bold text-green-800 mb-2">Location</h2>
            <p className="text-gray-600 text-sm mb-3">Main Road, Hargeisa, Somaliland</p>
            <span className="inline-flex items-center text-red-600 text-sm font-medium group-hover:underline">
              Get directions <FiArrowRight className="ml-1" />
            </span>
          </Link>

          <Link
            href="/visit/tickets"
            className="group bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition hover:-translate-y-1"
          >
            <FiDollarSign className="text-red-500 text-4xl mb-4" />
            <h2 className="text-xl font-serif font-bold text-green-800 mb-2">Tickets</h2>
            <p className="text-gray-600 text-sm mb-3">Adults $5, students $2, children free</p>
            <span className="inline-flex items-center text-red-600 text-sm font-medium group-hover:underline">
              See prices <FiArrowRight className="ml-1" />
            </span>
          </Link>
        </div>

        {/* Additional information row */}
        <div className="mt-10 max-w-4xl mx-auto">
          <div className="bg-green-50 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-green-800">
              <FiInfo className="text-xl" />
              <span className="text-sm">For group bookings or special assistance:</span>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <a href="mailto:info@somalilandmuseum.org" className="text-green-700 hover:underline font-medium">info@somalilandmuseum.org</a>
              <span className="text-green-300">|</span>
              <a href="tel:+252636819294" className="text-green-700 hover:underline font-medium">+252 63 681 9294</a>
            </div>
          </div>
        </div>

        {/* Accessibility note */}
        <div className="mt-6 text-center text-xs text-gray-400">
          Wheelchair accessible • Free parking available • Guided tours in English, Somali, and Arabic
        </div>
      </div>
    </div>
  );
}