import { FaLandmark, FaScroll, FaBuilding, FaGlobeAfrica, FaUsers } from "react-icons/fa";
import { GiBookshelf, GiLaurelCrown, GiHistogram } from "react-icons/gi";

export const metadata = {
  title: "History | Somaliland National Museum",
  description: "Discover the rich history of the Somaliland National Museum – from its founding in 1972 to the present day.",
};

// Key historical milestones
const milestones = [
  {
    year: "1972",
    title: "Foundation",
    description: "The museum was established in Hargeisa by decree of the Somali government, initially housing a small collection of archaeological finds and ethnographic objects.",
    icon: FaLandmark,
  },
  {
    year: "1988–1991",
    title: "Civil War & Destruction",
    description: "During the Somali civil war, the museum suffered severe damage. Many artifacts were looted or destroyed, and the building was left in ruins.",
    icon: GiHistogram,
  },
  {
    year: "1991",
    title: "Independence & Revival",
    description: "Somaliland declared independence, and local elders and intellectuals began efforts to recover and restore the museum's collections.",
    icon: FaScroll,
  },
  {
    year: "2000",
    title: "Reconstruction",
    description: "With support from UNESCO and international partners, the museum building was rebuilt and a new exhibition wing was added.",
    icon: FaBuilding,
  },
  {
    year: "2015",
    title: "Digital Archive Launch",
    description: "The museum launched its online collections database, making thousands of artifacts accessible to researchers worldwide.",
    icon: FaGlobeAfrica,
  },
  {
    year: "2024",
    title: "Modernization",
    description: "A major renovation introduced climate-controlled storage, new galleries, and enhanced visitor facilities.",
    icon: GiLaurelCrown,
  },
];

// Historical facts/stats
const facts = [
  { value: "10,000+", label: "Artifacts Preserved", icon: GiBookshelf },
  { value: "3", label: "Major Excavations", icon: FaLandmark },
  { value: "50+", label: "International Collaborations", icon: FaGlobeAfrica },
  { value: "15", label: "Community Outreach Programs", icon: FaUsers },
];

export default function HistoryPage() {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section with Background Image */}
      <section className="relative bg-gradient-to-r from-green-900 to-green-700 text-white py-20 md:py-28 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" />
        
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4">Our History</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-green-50">
            From a small colonial storefront to a modern national institution — the journey of preserving Somaliland's heritage.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-semibold text-green-800 mb-4">A Legacy of Resilience</h2>
            <div className="w-24 h-1 bg-red-500 mx-auto mb-6" />
            <p className="text-gray-600 text-lg leading-relaxed">
              The Somaliland National Museum has weathered war, neglect, and rebirth. Today, it stands as a beacon of 
              cultural pride and historical preservation, safeguarding the memory of Somaliland for future generations.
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
              {milestones.map((item, idx) => (
                <div key={idx} className={`relative flex flex-col lg:flex-row ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8`}>
                  <div className="w-full lg:w-5/12">
                    <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-red-500">
                      <div className="flex items-center gap-3 mb-2">
                        <item.icon className="text-red-500 text-2xl" />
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
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Quick Facts */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {facts.map((fact, idx) => (
              <div key={idx} className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition">
                <fact.icon className="w-12 h-12 text-red-500 mx-auto mb-3" />
                <div className="text-3xl font-bold text-green-800">{fact.value}</div>
                <p className="text-gray-500 text-sm uppercase tracking-wide mt-2">{fact.label}</p>
              </div>
            ))}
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
                The idea for a national museum in Somaliland dates back to the early 1970s, when the region was still 
                part of Somalia. In 1972, President Siad Barre officially inaugurated the museum in a small building 
                in central Hargeisa, with a modest collection of archaeological artifacts and ethnographic objects 
                donated by local communities and researchers.
              </p>
              <p>
                During the civil war of the late 1980s, the museum was heavily damaged. Many precious items were 
                looted or destroyed, and the building was abandoned. After Somaliland declared independence in 1991, 
                a group of dedicated citizens – including elders, academics, and former museum staff – began the 
                painstaking work of recovering what remained.
              </p>
              <p>
                With the help of UNESCO, the British Museum, and other international partners, the museum was 
                rebuilt and reopened in 2000. A new wing was added, and professional conservation and curation 
                practices were introduced. In 2015, the museum launched its digital archive, making its collections 
                accessible online for the first time.
              </p>
              <p>
                In 2024, a major modernization project was completed, adding climate-controlled storage, interactive 
                exhibits, and a dedicated education center. Today, the Somaliland National Museum is not only a 
                repository of the past but a vibrant cultural hub for the present and future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-white text-center">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-green-800 mb-3">Explore Our Collections</h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-6">
            Dive deeper into Somaliland's heritage through our artifacts, photographs, and archives.
          </p>
          <a href="/collections" className="btn-primary inline-block px-8 py-3">Browse Collections</a>
        </div>
      </section>
    </div>
  );
}