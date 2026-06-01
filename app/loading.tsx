export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 backdrop-blur-sm">
      <div className="text-center px-4">
        {/* Animated ring + star */}
        <div className="relative mx-auto mb-6 h-20 w-20">
          {/* Outer ring spinner (green + red gradient) */}
          <div className="absolute inset-0 rounded-full border-4 border-green-200 border-t-green-700 border-r-red-500 animate-spin" />
          {/* Inner star (black + gold-effect but using black) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl text-black animate-pulse">★</span>
          </div>
        </div>

        {/* Loading text with green accent */}
        <div className="space-y-3">
          <p className="font-serif text-2xl font-semibold text-green-800 tracking-wide">
            Loading
            <span className="inline-flex ml-1">
              <span className="animate-bounce [animation-delay:-0.3s]">.</span>
              <span className="animate-bounce [animation-delay:-0.15s]">.</span>
              <span className="animate-bounce">.</span>
            </span>
          </p>
          <p className="text-sm text-gray-600 font-mono">
            Preparing Somaliland's heritage for you
          </p>
        </div>

        {/* Brand line in green/red */}
        <div className="mt-8">
          <p className="text-xs text-green-700/60 tracking-wider">
            Somaliland National Museum
          </p>
        </div>
      </div>
    </div>
  );
}