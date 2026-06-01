'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  FiMapPin,
  FiHeadphones,
  FiMaximize2,
  FiInfo,
  FiChevronRight,
  FiMenu,
  FiX,
} from 'react-icons/fi';
import { FaPlayCircle, FaVolumeUp, FaCompass } from 'react-icons/fa';

// ---------- Types ----------
interface Room {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  audioGuide?: string;
}

interface Artifact {
  id: string;
  name: string;
  description: string;
  image: string;
  year: string;
}

// ---------- Data (reliable, working image URLs) ----------
const rooms: Room[] = [
  {
    id: 'prehistoric',
    name: 'Prehistoric Gallery',
    description: 'Rock art, fossils, and the dawn of human civilisation.',
    longDescription:
      'Explore one of the richest collections of prehistoric rock art in the Horn of Africa. See the famous Laas Geel paintings, ancient stone tools, and early human fossils that tell the story of our ancestors.',
    image: 'https://images.unsplash.com/photo-1564334099228-2f6e5b9f2c9d?w=1200&h=800&fit=crop',
  },
  {
    id: 'medieval',
    name: 'Medieval Kingdoms',
    description: 'Sultanates, trade routes, and Islamic heritage.',
    longDescription:
      'Journey through the golden age of Somali sultanates. This hall showcases illuminated Qurans, copper coins from the Adal Sultanate, and artifacts from ancient trade networks linking Africa, Arabia, and India.',
    image: 'https://images.unsplash.com/photo-1598524376838-5c2f5a3d2b0f?w=1200&h=800&fit=crop',
  },
  {
    id: 'ethnographic',
    name: 'Ethnographic Hall',
    description: 'Traditional nomadic life, crafts, and everyday objects.',
    longDescription:
      'Experience the rich material culture of Somali nomads. From woven tents and camel saddles to intricate jewellery and coffee rituals, this gallery celebrates living traditions.',
    image: 'https://images.unsplash.com/photo-1566212014872-5c43fa2433c4?w=1200&h=800&fit=crop',
  },
  {
    id: 'contemporary',
    name: 'Contemporary Somaliland',
    description: 'Modern art, independence, and national identity.',
    longDescription:
      'Dive into modern Somali expression through paintings, sculptures, and multimedia works. This space also honours the struggle for independence and the resilience of the Somali people.',
    image: 'https://images.unsplash.com/photo-1566140967404-b8b1f1c3d2a8?w=1200&h=800&fit=crop',
  },
];

const artifacts: Artifact[] = [
  {
    id: 'laasgeel',
    name: 'Laas Geel Rock Painting',
    description: 'One of the oldest rock art sites in Africa, depicting cattle and human figures.',
    image: 'https://images.unsplash.com/photo-1564334099228-2f6e5b9f2c9d?w=600&h=450&fit=crop',
    year: '5,000 years old',
  },
  {
    id: 'quran',
    name: 'Ancient Quran Manuscript',
    description: 'A beautifully illuminated Quran from the 15th century, brought from Harar.',
    image: 'https://images.unsplash.com/photo-1598524376838-5c2f5a3d2b0f?w=600&h=450&fit=crop',
    year: '1450 CE',
  },
  {
    id: 'nomad_tent',
    name: 'Nomad Aqal (Tent)',
    description: 'Traditional portable home of the Somali nomads, made of woven grass and cloth.',
    image: 'https://images.unsplash.com/photo-1566212014872-5c43fa2433c4?w=600&h=450&fit=crop',
    year: '20th century',
  },
  {
    id: 'independence',
    name: 'Independence Flag',
    description: 'The first Somaliland flag raised on May 18, 1991.',
    image: 'https://images.unsplash.com/photo-1566140967404-b8b1f1c3d2a8?w=600&h=450&fit=crop',
    year: '1991',
  },
];

// ---------- Helper Components ----------
const AudioButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="absolute bottom-3 right-3 bg-gold/90 text-charcoal p-2 rounded-full backdrop-blur-sm cursor-not-allowed opacity-80"
        disabled
        aria-label="Audio guide coming soon"
      >
        <FiHeadphones size={18} />
      </button>
      {showTooltip && (
        <div className="absolute bottom-12 right-0 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
          Audio guide coming soon
        </div>
      )}
    </div>
  );
};

const ArtifactCard = ({ artifact }: { artifact: Artifact }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="group bg-white rounded-xl shadow-md overflow-hidden border border-beige/40 h-full flex flex-col"
    >
      <div className="relative h-48 w-full bg-deep-green/20">
        {!imgError ? (
          <Image
            src={artifact.image}
            alt={artifact.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-3xl text-gold">📜</div>
        )}
        <button
          type="button"
          onClick={() => setShowDetails(true)}
          className="absolute top-2 right-2 bg-black/50 p-1.5 rounded-full text-white backdrop-blur-sm hover:bg-gold transition z-10"
          aria-label="View details"
        >
          <FiInfo size={16} />
        </button>
      </div>
      <div className="p-4 flex-1">
        <h4 className="font-bold text-deep-green">{artifact.name}</h4>
        <p className="text-xs text-charcoal/60 mt-1">{artifact.year}</p>
        <div className="mt-2 flex items-center gap-1 text-gold text-xs font-semibold">
          <FiMapPin size={12} /> Artifact hotspot
        </div>
      </div>

      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
            onClick={() => setShowDetails(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white max-w-md w-full rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 w-full">
                <Image src={artifact.image} alt={artifact.name} fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-deep-green">{artifact.name}</h3>
                <p className="text-sm text-gold mb-3">{artifact.year}</p>
                <p className="text-charcoal/80">{artifact.description}</p>
                <button
                  type="button"
                  onClick={() => setShowDetails(false)}
                  className="mt-4 px-4 py-2 bg-deep-green text-white rounded-full w-full"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ---------- Main Client Component ----------
export default function ClientVirtualTour() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.3]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  // Close sidebar on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Hero background image (stable)
  const heroImage = 'https://images.unsplash.com/photo-1566378246598-5b11a0d486cc?w=1600&h=900&fit=crop';
  const threeSixtyImage = 'https://images.unsplash.com/photo-1566378246598-5b11a0d486cc?w=800&h=450&fit=crop';

  return (
    <div className="bg-beige text-charcoal overflow-x-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ opacity: heroOpacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroImage})` }} />
          <div className="absolute inset-0 bg-deep-green/40 mix-blend-multiply" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white drop-shadow-lg"
          >
            Somaliland National Museum
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-4 text-lg md:text-xl text-beige/90"
          >
            Step inside – explore 5,000 years of heritage from your browser.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8"
          >
            <button
              type="button"
              onClick={() => scrollToSection(rooms[0].id)}
              className="bg-gold text-deep-green px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-gold/90 transition transform hover:scale-105 inline-flex items-center gap-2"
            >
              Start Virtual Tour <FaPlayCircle />
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Sticky Desktop Navigation */}
      <div className="sticky top-24 z-40 hidden lg:block w-20 right-4 ml-auto">
        <nav className="fixed top-1/2 transform -translate-y-1/2 right-6 bg-white/80 backdrop-blur-md rounded-full shadow-lg p-2 flex flex-col gap-3">
          {rooms.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => scrollToSection(room.id)}
              className="w-10 h-10 rounded-full bg-beige/60 hover:bg-gold text-deep-green flex items-center justify-center transition"
              title={room.name}
            >
              <FaCompass size={16} />
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="lg:hidden fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="bg-deep-green text-white p-3 rounded-full shadow-xl"
          aria-label="Open navigation menu"
        >
          <FiMenu size={24} />
        </button>
      </div>

      {/* Mobile Slide-out Menu */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed inset-y-0 right-0 w-64 bg-white shadow-2xl z-50 p-6 flex flex-col gap-4"
          >
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="self-end text-deep-green"
              aria-label="Close menu"
            >
              <FiX size={24} />
            </button>
            <h3 className="font-serif font-bold text-deep-green text-lg">Museum Rooms</h3>
            {rooms.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => {
                  setSidebarOpen(false);
                  scrollToSection(room.id);
                }}
                className="text-left py-2 border-b border-beige hover:text-gold transition"
              >
                {room.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery Overview Section (Cards) */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-green">Explore the Galleries</h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-3 rounded-full" />
            <p className="text-charcoal/70 max-w-2xl mx-auto mt-4">
              Four immersive rooms, each telling a unique chapter of Somaliland's story.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rooms.map((room) => (
              <motion.div
                key={room.id}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg cursor-pointer border border-beige/30 h-full flex flex-col"
                onClick={() => scrollToSection(room.id)}
                onKeyDown={(e) => e.key === 'Enter' && scrollToSection(room.id)}
                role="button"
                tabIndex={0}
              >
                <div className="relative h-56 w-full bg-deep-green/20">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <AudioButton />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-xl font-serif font-bold text-deep-green mb-1">{room.name}</h3>
                  <p className="text-sm text-charcoal/70 flex-1">{room.description}</p>
                  <div className="mt-4 flex items-center text-gold text-sm font-semibold group-hover:gap-2 transition-all">
                    Explore room <FiChevronRight className="ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Room Sections with long descriptions */}
      {rooms.map((room) => (
        <section
          key={room.id}
          id={room.id}
          className="scroll-mt-20 py-16 md:py-24 bg-white even:bg-beige/10"
        >
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-green mb-4">
                  {room.name}
                </h2>
                <div className="w-16 h-0.5 bg-gold mb-6" />
                <p className="text-charcoal/80 text-lg leading-relaxed">{room.longDescription}</p>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => scrollToSection('artifacts')}
                    className="inline-flex items-center gap-2 bg-deep-green text-white px-6 py-3 rounded-full hover:bg-deep-green/90 transition"
                  >
                    See featured artifacts <FiChevronRight />
                  </button>
                </div>
              </div>
              <div className="order-1 lg:order-2 relative h-80 lg:h-96 rounded-xl overflow-hidden shadow-xl">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Featured Artifacts Section */}
      <section id="artifacts" className="py-20 bg-beige/30 scroll-mt-20">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-green text-center mb-12">
            Featured Artifacts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {artifacts.map((artifact) => (
              <ArtifactCard key={artifact.id} artifact={artifact} />
            ))}
          </div>
        </div>
      </section>

      {/* 360° Experience Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-green mb-4">
                360° Virtual Experience
              </h2>
              <div className="w-16 h-0.5 bg-gold mb-6" />
              <p className="text-charcoal/80 mb-6">
                Immerse yourself in the main hall. Click and drag to look around, or use VR mode for
                a deeper experience.
              </p>
              <button
                type="button"
                className="inline-flex items-center gap-2 bg-deep-green text-white px-6 py-3 rounded-full hover:bg-deep-green/90 transition"
              >
                <FiMaximize2 /> Launch 360° View
              </button>
            </div>
            <div className="flex-1 relative group cursor-pointer">
              <div className="relative h-80 w-full rounded-xl overflow-hidden shadow-xl">
                <Image
                  src={threeSixtyImage}
                  alt="360 preview of museum hall"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition">
                  <div className="bg-gold text-deep-green rounded-full p-4">
                    <FiMaximize2 className="text-2xl" />
                  </div>
                </div>
              </div>
              <p className="text-center text-sm text-charcoal/60 mt-2">Click to launch 360° tour (demo)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Audio Guide Section */}
      <section className="py-20 bg-deep-green text-white">
        <div className="container-custom text-center">
          <FaVolumeUp className="text-4xl text-gold mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Audio Guide</h2>
          <p className="max-w-2xl mx-auto mb-8 text-beige/90">
            Listen to expert commentary as you walk through the museum. Available in English, Somali,
            and Arabic.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['English', 'Soomaali', 'العربية'].map((lang) => (
              <button
                key={lang}
                type="button"
                disabled
                className="bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full font-semibold flex items-center gap-2 opacity-70 cursor-not-allowed"
              >
                <FiHeadphones /> {lang} (coming soon)
              </button>
            ))}
          </div>
          <div className="mt-8 text-sm text-beige/70">
            *Audio guide devices available at the information desk.
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="py-20 bg-gold text-deep-green">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Visit Us In Person</h2>
          <p className="max-w-2xl mx-auto mb-8 text-deep-green/80">
            Nothing compares to seeing our collections face to face. Plan your trip to Hargeisa
            today.
          </p>
          <Link
            href="/visit"
            className="inline-block bg-deep-green text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-deep-green/90 transition"
          >
            Plan Your Visit
          </Link>
        </div>
      </section>
    </div>
  );
}