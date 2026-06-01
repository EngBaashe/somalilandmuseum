import { FaUserTie, FaUniversity, FaBook, FaArchive, FaShieldAlt } from "react-icons/fa";
import { GiDiploma, GiLaurelCrown } from "react-icons/gi";

export const metadata = {
  title: "Leadership | Somaliland National Museum",
  description: "Meet the leadership team and board of trustees of the Somaliland National Museum.",
};

// Leadership team data
const leadership = [
  {
    name: "Dr. Ahmed Dualeh",
    title: "Director General",
    department: "Executive Office",
    bio: "Dr. Dualeh holds a PhD in Archaeology from the University of London. He has over 20 years of experience in heritage management and has led major excavation projects across Somaliland.",
    imagePlaceholder: "👨‍🏫",
    icon: FaUserTie,
  },
  {
    name: "Prof. Fatima Jama",
    title: "Deputy Director - Collections",
    department: "Curatorial & Research",
    bio: "Professor of Ethnography at University of Hargeisa. She specializes in Somali nomadic material culture and has published extensively on traditional crafts.",
    imagePlaceholder: "👩‍🏫",
    icon: FaArchive,
  },
  {
    name: "Eng. Mohamed Hersi",
    title: "Deputy Director - Operations",
    department: "Facilities & Administration",
    bio: "Civil engineer with 15 years of experience managing cultural infrastructure projects. He oversaw the museum's 2024 renovation.",
    imagePlaceholder: "👨‍🔧",
    icon: FaShieldAlt,
  },
  {
    name: "Safia Abdi",
    title: "Head of Education",
    department: "Public Programs",
    bio: "Former teacher and curriculum developer, she leads school outreach and community engagement initiatives.",
    imagePlaceholder: "👩‍🏫",
    icon: FaBook,
  },
  {
    name: "Osman Diriye",
    title: "Chief Curator",
    department: "Archaeology & History",
    bio: "Specialist in pre-Islamic rock art and medieval Somali kingdoms. He curated the Laas Geel gallery.",
    imagePlaceholder: "👨‍🎨",
    icon: GiLaurelCrown,
  },
  {
    name: "Hinda Farah",
    title: "Head of Conservation",
    department: "Preservation Lab",
    bio: "Trained at ICCROM (Italy), she leads the restoration of manuscripts and organic artifacts.",
    imagePlaceholder: "👩‍🔬",
    icon: GiDiploma,
  },
];

// Board of Trustees
const board = [
  { name: "Hon. Yasmin Mohamed", role: "Chairperson", background: "Former Minister of Culture" },
  { name: "Sultan Abdirahman Kalil", role: "Vice Chairperson", background: "Traditional leader, heritage advocate" },
  { name: "Prof. Abdi Ismail", role: "Secretary", background: "Historian, University of Hargeisa" },
  { name: "Amina Warsame", role: "Treasurer", background: "Economist, cultural philanthropist" },
];

export default function LeadershipPage() {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section with Background Image */}
      <section className="relative bg-gradient-to-r from-green-900 to-green-700 text-white py-16 md:py-20 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" />
        
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4">Leadership & Governance</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-green-50">
            Meet the dedicated team preserving Somaliland's heritage and guiding the museum into the future.
          </p>
        </div>
      </section>

      {/* Leadership Grid */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-semibold text-green-800">Executive Leadership</h2>
            <div className="w-24 h-1 bg-red-500 mx-auto mt-2 mb-4" />
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our leadership team brings decades of experience in heritage, research, and museum management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((person, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <div className="h-32 bg-green-800 flex items-center justify-center text-6xl">
                  <span className="text-white/90 drop-shadow-md">{person.imagePlaceholder}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <person.icon className="text-red-500" size={20} />
                    <h3 className="text-xl font-bold text-green-800">{person.name}</h3>
                  </div>
                  <p className="text-red-600 font-semibold text-sm uppercase tracking-wide">{person.title}</p>
                  <p className="text-gray-500 text-xs mb-3">{person.department}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board of Trustees Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif font-semibold text-green-800">Board of Trustees</h2>
            <div className="w-24 h-1 bg-red-500 mx-auto mt-2 mb-4" />
            <p className="text-gray-600 max-w-2xl mx-auto">
              The governing body providing strategic oversight and support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {board.map((member, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl shadow-sm text-center border border-gray-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FaUniversity className="text-green-700 text-2xl" />
                </div>
                <h3 className="font-bold text-green-800">{member.name}</h3>
                <p className="text-red-600 text-sm font-semibold mt-1">{member.role}</p>
                <p className="text-gray-500 text-xs mt-2">{member.background}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-white text-center">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-green-800 mb-3">Join Our Mission</h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-6">
            Interested in contributing to Somaliland's cultural heritage? Contact our leadership team.
          </p>
          <a href="/contact" className="btn-primary inline-block px-8 py-3">Contact Leadership</a>
        </div>
      </section>
    </div>
  );
}