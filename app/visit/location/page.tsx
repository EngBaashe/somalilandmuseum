import { FiMapPin, FiNavigation, FiInfo } from "react-icons/fi";

export const metadata = {
  title: "Location & Directions | Somaliland National Museum",
  description: "Find our location in Hargeisa, Somaliland. Get directions by car, taxi, or public transport.",
};

export default function LocationPage() {
  const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.550230851141!2d44.062585!3d9.560000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x162c4c8a4e5b8c1f%3A0x8e1b9c0b7c1f8a3!2sHargeisa%2C%20Somaliland!5e0!3m2!1sen!2s!4v1712345678901!5m2!1sen!2s";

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
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Location & Directions</h1>
            <div className="w-16 h-0.5 bg-red-400 mx-auto mb-4" />
            <p className="text-green-50">Find us in the heart of Hargeisa</p>
          </div>
        </div>
      </section>

      <div className="container-custom py-10 md:py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map Card */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="relative pb-[56.25%] h-0">
              <iframe 
                src={mapSrc} 
                className="absolute top-0 left-0 w-full h-full" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                title="Museum location map"
              />
            </div>
            <div className="p-4 bg-gray-50 text-center text-sm text-gray-600 flex items-center justify-center gap-2">
              <FiMapPin className="text-red-500" />
              <span>Independence Avenue, Hargeisa, Somaliland</span>
            </div>
          </div>

          {/* Directions Card */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="bg-green-50 px-6 py-4 border-b border-green-100">
              <div className="flex items-center gap-2">
                <FiNavigation className="text-red-500 text-xl" />
                <h2 className="text-xl font-serif font-semibold text-green-800">How to Get Here</h2>
              </div>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">🚗</div>
                <div>
                  <h3 className="font-semibold text-gray-800">By Car / Taxi</h3>
                  <p className="text-gray-600 text-sm mt-0.5">
                    From Hargeisa International Airport, take a 15-minute taxi ride (approx. $5–10). 
                    The museum is located near the Independence Monument.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">🚌</div>
                <div>
                  <h3 className="font-semibold text-gray-800">By Bus</h3>
                  <p className="text-gray-600 text-sm mt-0.5">
                    Local minibuses from any part of the city stop near the museum. 
                    Ask for "Madaxtooyada" (Presidential Palace) – the museum is directly across.
                  </p>
                </div>
              </div>
              <div className="mt-4 p-3 bg-green-50 rounded-lg flex gap-2">
                <FiInfo className="text-green-700 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-green-800">
                  <strong>Landmark:</strong> The museum building has a large garden and the Somaliland flag at the entrance. 
                  It is opposite the Presidential Palace.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional info strip */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Parking is available for visitors. Wheelchair accessible entrance on the east side.
          </p>
        </div>
      </div>
    </div>
  );
}