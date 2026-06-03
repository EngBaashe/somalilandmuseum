import Link from 'next/link';
import Image from 'next/image';

export default function Admin500() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="relative w-24 h-24 mb-6">
        <Image src="/logo.png" alt="Museum Logo" fill className="object-contain" />
      </div>
      <h1 className="text-7xl font-serif font-bold text-gray-800 mb-2">500</h1>
      <div className="w-16 h-1 bg-red-500 mx-auto mb-4" />
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">Server error</h2>
      <p className="text-gray-500 max-w-md mb-6">
        Something went wrong on our end. Please try again later.
      </p>
      <Link
        href="/admin"
        className="btn-primary inline-flex items-center gap-2"
      >
        ← Back to Dashboard
      </Link>
    </div>
  );
}