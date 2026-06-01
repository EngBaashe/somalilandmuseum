"use client";

import Link from "next/link";
import { FiAlertTriangle, FiRefreshCw, FiHome } from "react-icons/fi";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center px-4 py-20">
      <div className="max-w-2xl mx-auto text-center">
        {/* Animated error icon */}
        <div className="mb-8">
          <div className="relative inline-block">
            <div className="text-8xl md:text-9xl text-red-500 opacity-20">!</div>
            <div className="absolute inset-0 flex items-center justify-center">
              <FiAlertTriangle className="text-6xl md:text-7xl text-red-500 animate-pulse" />
            </div>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-serif font-bold text-green-800 mb-4">
          System Error
        </h1>

        <div className="w-20 h-1 bg-red-500 mx-auto mb-6" />

        <p className="text-gray-600 text-lg mb-4 max-w-md mx-auto">
          We encountered an unexpected issue while processing your request.
        </p>

        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg mb-8 max-w-md mx-auto text-left">
          <p className="text-sm text-red-700 font-mono break-words">
            {error.message || "An unexpected error occurred. Please try again."}
          </p>
          {error.digest && (
            <p className="text-xs text-red-500 mt-2 font-mono">
              Error ID: {error.digest}
            </p>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <FiRefreshCw size={18} />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-green-700 text-green-700 rounded-lg hover:bg-green-50 transition-all duration-200"
          >
            <FiHome size={18} />
            <span>Return Home</span>
          </Link>
        </div>

        {/* Help text */}
        <div className="mt-10 text-sm text-gray-500">
          <p>If the problem persists, please contact us:</p>
          <a
            href="mailto:info@somalilandmuseum.org"
            className="text-green-700 hover:underline mt-1 inline-block"
          >
            info@somalilandmuseum.org
          </a>
        </div>

        {/* Footer note */}
        <div className="mt-8 text-xs text-gray-400">
          Somaliland National Museum • We apologize for the inconvenience
        </div>
      </div>
    </div>
  );
}