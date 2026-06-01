"use client";

import Link from "next/link";
import { FiHome, FiSearch, FiArrowLeft } from "react-icons/fi";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center px-4 py-20">
      <div className="max-w-2xl mx-auto text-center">
        {/* Animated 404 with star motif */}
        <div className="relative mb-8">
          <div className="text-8xl md:text-9xl font-bold font-serif text-green-800 opacity-20">404</div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="text-7xl md:text-8xl animate-pulse">★</div>
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-ping" />
            </div>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-serif font-bold text-green-800 mb-4">
          Page Not Found
        </h1>
        
        <div className="w-20 h-1 bg-red-500 mx-auto mb-6" />

        <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
          The page you are looking for doesn't exist or has been moved. 
          Please check the URL or return to our homepage.
        </p>

        {/* Navigation buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <FiHome size={18} />
            <span>Return Home</span>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-green-700 text-green-700 rounded-lg hover:bg-green-50 transition-all duration-200"
          >
            <FiArrowLeft size={18} />
            <span>Go Back</span>
          </button>
        </div>

        {/* Quick links to popular sections */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-4">You might want to visit:</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/collections" className="text-green-700 hover:text-green-900 text-sm font-medium">Collections</Link>
            <span className="text-gray-300">•</span>
            <Link href="/visit" className="text-green-700 hover:text-green-900 text-sm font-medium">Plan Your Visit</Link>
            <span className="text-gray-300">•</span>
            <Link href="/contact" className="text-green-700 hover:text-green-900 text-sm font-medium">Contact Us</Link>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-8 text-xs text-gray-400">
          Somaliland National Museum • Preserving Heritage
        </div>
      </div>
    </div>
  );
}