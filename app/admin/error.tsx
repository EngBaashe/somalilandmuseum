'use client';

import { useEffect } from 'react';
import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';
import Image from 'next/image';

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Admin route error:', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="relative w-24 h-24 mb-6">
        <Image src="/logo.png" alt="Museum Logo" fill className="object-contain" />
      </div>
      <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
        <FiAlertTriangle className="w-8 h-8 text-red-600" />
      </div>
      <h1 className="text-3xl font-serif font-bold text-gray-800 mb-2">Something went wrong</h1>
      <div className="w-16 h-1 bg-red-500 mx-auto mb-4" />
      <p className="text-gray-600 max-w-md mb-2">
        {error.message || 'An unexpected error occurred in the admin panel.'}
      </p>
      <p className="text-sm text-gray-500 max-w-md mb-6">
        Our team has been notified. You can try reloading the page.
      </p>
      <button
        onClick={reset}
        className="btn-primary inline-flex items-center gap-2"
      >
        <FiRefreshCw size={16} />
        Try again
      </button>
    </div>
  );
}