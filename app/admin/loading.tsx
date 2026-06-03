import Image from 'next/image';

export default function AdminLoading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto mb-4">
          {/* Spinning ring with green, red, black conic gradient – thinner lines */}
          <div
            className="absolute inset-0 rounded-full animate-spin"
            style={{
              background: 'conic-gradient(from 0deg, #4A7C59 0deg 120deg, #C8102E 120deg 240deg, #000000 240deg 360deg)',
              mask: 'radial-gradient(transparent 60%, black 60.5%)',
              WebkitMask: 'radial-gradient(transparent 60%, black 60.5%)',
            }}
          />
          {/* Pulsing logo in center */}
          <div className="absolute inset-0 flex items-center justify-center animate-pulse">
            <Image
              src="/logo.png"
              alt="Museum Logo"
              width={48}
              height={48}
              className="object-contain"
            />
          </div>
        </div>
        <p className="text-green-700 font-medium">Loading admin panel...</p>
      </div>
    </div>
  );
}