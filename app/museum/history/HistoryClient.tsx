// app/museum/history/HistoryClient.tsx
"use client";

import { FaLandmark, FaBuilding, FaGlobeAfrica, FaUsers, FaCalendarAlt } from "react-icons/fa";
import { GiBookshelf, GiLaurelCrown } from "react-icons/gi";

interface Milestone {
  year: string;
  title: string;
  description: string;
}

interface Fact {
  value: string;
  label: string;
}

interface HistoryClientProps {
  milestones: Milestone[];
  facts: Fact[];
}

export default function HistoryClient({ milestones, facts }: HistoryClientProps) {
  // Map icons to milestones (we could also pass icon names and resolve, but simpler to map inside)
  const milestoneIcons = [FaLandmark, GiLaurelCrown];
  const factIcons = [FaCalendarAlt, FaBuilding, FaGlobeAfrica, FaUsers];

  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-900 to-green-700 text-white py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4">Our History</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-green-50">
            The story of a new national institution dedicated to preserving Somaliland's heritage for future generations.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-semibold text-green-800 mb-4">A New Chapter for Somaliland</h2>
            <div className="w-24 h-1 bg-red-500 mx-auto mb-6" />
            <p className="text-gray-600 text-lg leading-relaxed">
              The National Museum of Somaliland is a modern institution, born from a vision to create a
              central hub for the nation's cultural and historical treasures. Opened in 2024, it represents
              a new era of heritage preservation and national pride.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline / Milestones */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-semibold text-green-800">Key Milestones</h2>
            <div className="w-20 h-1 bg-red-500 mx-auto mt-2" />
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-green-200" />
            <div className="space-y-12">
              {milestones.map((item, idx) => {
                const Icon = milestoneIcons[idx] || FaLandmark;
                return (
                  <div
                    key={idx}
                    className={`relative flex flex-col lg:flex-row ${
                      idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                    } items-center gap-8`}
                  >
                    <div className="w-full lg:w-5/12">
                      <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-red-500">
                        <div className="flex items-center gap-3 mb-2">
                          <Icon className="text-red-500 text-2xl" />
                          <h3 className="text-2xl font-bold text-green-800">{item.year}</h3>
                        </div>
                        <h4 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h4>
                        <p className="text-gray-600 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                    <div className="hidden lg:block w-2/12 text-center">
                      <div className="w-4 h-4 bg-red-500 rounded-full mx-auto shadow-md" />
                    </div>
                    <div className="w-full lg:w-5/12"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Quick Facts */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {facts.map((fact, idx) => {
              const Icon = factIcons[idx] || FaBuilding;
              return (
                <div key={idx} className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition">
                  <Icon className="w-12 h-12 text-red-500 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-green-800">{fact.value}</div>
                  <p className="text-gray-500 text-sm uppercase tracking-wide mt-2">{fact.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed History Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-serif font-semibold text-green-800 text-center mb-8">The Full Story</h2>
            <div className="prose prose-lg text-gray-600 mx-auto space-y-6">
              <p>
                <strong>A Vision Realized (2019):</strong> The National Museum of Somaliland is a modern
                institution with a short but significant history. The project began on October 26, 2019,
                when President Muse Bihi Abdi laid the foundation stone for the new museum. This
                marked the official start of construction for a building designed to be a state-of-the-art
                facility for preserving and showcasing the nation's heritage.
              </p>
              <p>
                <strong>Construction and Development:</strong> The museum was built on 26 June Street in
                Hargeisa. The project was managed by the Board of Public Building and designed by
                architect Rashid Ali of Rio Architects. The construction process was a significant
                undertaking, reflecting the government's commitment to creating a lasting cultural landmark.
              </p>
              <p>
                <strong>Grand Opening (2024):</strong> The museum was officially inaugurated on July 29, 2024,
                by President Muse Bihi Abdi. This event marked the culmination of years of planning and
                construction. The National Museum of Somaliland now stands as a premier cultural institution,
                dedicated to collecting, preserving, and interpreting the history and heritage of Somaliland
                for its citizens and visitors from around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-white text-center">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-green-800 mb-3">
            Explore Our Collections
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-6">
            Dive deeper into Somaliland's heritage through our artifacts, photographs, and archives.
          </p>
          <a href="/collections" className="btn-primary inline-block px-8 py-3">
            Browse Collections
          </a>
        </div>
      </section>
    </div>
  );
}