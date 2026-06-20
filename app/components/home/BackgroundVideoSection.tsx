// app/components/home/BackgroundVideoSection.tsx
import Link from "next/link";
import { FiArrowRight, FiMapPin, FiVideo } from "react-icons/fi";

export default function BackgroundVideoSection() {
  return (
    <section className="relative h-[75vh] min-h-[600px] overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      >
        <source
          src="https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/museum.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Decorative Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/50" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container-custom">
          <div className="max-w-2xl">
            {/* Small Label */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6">
              <FiVideo className="text-red-500" />
              <span className="text-sm text-white tracking-wide uppercase">
                Museum Experience
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6">
              <span className="text-green-500">Discover</span>{" "}
              <span className="text-white">the Soul of</span>{" "}
              <span className="text-red-500">Somaliland</span>
            </h2>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-8">
              Step inside a journey through ancient civilizations, nomadic
              traditions, priceless artifacts, and the living history of
              Somaliland.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/visit"
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-xl inline-flex items-center justify-center"
              >
                Visit The Museum
                <FiArrowRight className="ml-2" />
              </Link>

              <Link
                href="/virtual-tour"
                className="border border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 inline-flex items-center justify-center"
              >
                Watch Virtual Tour
              </Link>
            </div>

            {/* Bottom Note */}
            <div className="mt-8 flex items-center gap-2 text-white/70 text-sm">
              <FiMapPin />
              <span>National Museum • Hargeisa • Somaliland</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}