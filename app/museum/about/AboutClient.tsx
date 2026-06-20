// app/museum/about/AboutClient.tsx
"use client";

import { useState, useEffect } from "react";
import {
  GiEarthAmerica,
  GiLaurelCrown,
  GiHistogram,
  GiArchiveResearch,
  GiHand,
  GiTakeMyMoney,
  GiTrophyCup,
  GiCrossedSwords,
  GiPeaceDove,
} from "react-icons/gi";
import { FaLandmark, FaUsers, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

interface HeroImage {
  url: string;
  position: string;
}

interface AboutClientProps {
  heroImages: HeroImage[];
}

export default function AboutClient({ heroImages }: AboutClientProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-slide every 2 seconds
  useEffect(() => {
    if (heroImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const stats = [
    { value: "10,000+", label: "Artifacts", icon: GiArchiveResearch },
    { value: "5+", label: "Galleries", icon: FaLandmark },
    { value: "50+", label: "Staff & Researchers", icon: FaUsers },
    { value: "2024", label: "Year Opened", icon: FaCalendarAlt },
  ];

  const timeline = [
    {
      year: "2019",
      title: "Foundation Laid",
      description:
        "President Muse Bihi Abdi lays the foundation stone on 26 October 2019.",
    },
    {
      year: "2024",
      title: "Grand Inauguration",
      description:
        "The museum officially opens on 29 July 2024, with two six‑story buildings.",
    },
  ];

  const values = [
    {
      icon: GiLaurelCrown,
      title: "Preservation",
      desc: "Safeguarding Somaliland's heritage for future generations.",
    },
    {
      icon: GiEarthAmerica,
      title: "Education",
      desc: "Inspiring learning through history, culture and science.",
    },
    {
      icon: GiHand,
      title: "Community",
      desc: "Engaging local communities as custodians of heritage.",
    },
    {
      icon: GiTakeMyMoney,
      title: "Sustainability",
      desc: "Responsible stewardship of collections and resources.",
    },
  ];

  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section with Auto-Sliding Carousel */}
      <section className="relative h-[50vh] md:h-[60vh] min-h-[400px] overflow-hidden">
        {heroImages.map((img, idx) => (
          <div
            key={idx}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{
              backgroundImage: `url(${img.url})`,
              backgroundSize: "cover",
              backgroundPosition: img.position,
              opacity: currentImageIndex === idx ? 1 : 0,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container-custom h-full flex flex-col justify-center text-center text-white">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold mb-3 drop-shadow-lg">
            About the Museum
          </h1>
          <p className="text-base md:text-xl max-w-3xl mx-auto text-green-50 drop-shadow">
            A new national institution dedicated to preserving and celebrating
            Somaliland's heritage.
          </p>
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {heroImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentImageIndex === idx ? "bg-red-500 w-4" : "bg-white/50"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-12 md:py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-green-800 mb-4">
              Our Mission
            </h2>
            <div className="w-24 h-1 bg-red-500 mx-auto mb-6" />
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              The National Museum of Somaliland exists to collect, preserve,
              research, and exhibit the cultural and natural heritage of
              Somaliland. We aim to foster national identity, promote education,
              and inspire a deeper understanding of our shared history.
            </p>
            <div className="bg-green-50 p-6 rounded-xl border-l-4 border-red-500 shadow-sm">
              <p className="italic text-gray-700 text-lg">
                "A nation that forgets its past has no future. Our museum is the
                keeper of memory, the storyteller of our ancestors, and the
                bridge to our children."
              </p>
              <p className="mt-3 font-semibold text-green-800">
                — Director of Museums, Somaliland
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="text-center p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition"
              >
                <stat.icon className="w-10 h-10 text-red-500 mx-auto mb-3" />
                <div className="text-2xl md:text-3xl font-bold text-green-800">
                  {stat.value}
                </div>
                <div className="text-gray-500 uppercase text-xs tracking-wide mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview & Location */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold text-green-800 mb-3">
                Overview
              </h2>
              <div className="w-16 h-1 bg-red-500 mb-5" />
              <p className="text-gray-600 mb-3 leading-relaxed">
                Located in the heart of Hargeisa on 26 June Street, the National
                Museum of Somaliland is the premier cultural institution in the
                country. Our collections span archaeology, ethnography, natural
                history, and contemporary art.
              </p>
              <p className="text-gray-600 mb-3 leading-relaxed">
                We hold thousands of objects, including ancient rock art from
                Laas Geel, traditional nomadic tools, Islamic manuscripts, and
                relics from the pre-colonial kingdoms.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The museum offers guided tours, educational programs, and
                temporary exhibitions. Admission is free for students and local
                community members.
              </p>
            </div>
            <div className="bg-green-100 rounded-xl overflow-hidden shadow-lg">
              <div className="h-56 bg-green-800 relative">
                <img
                  src="https://pub-23eefe47702c459aa85461cb882b09d1.r2.dev/museum_images/Somaliland_National_Museum.jpg"
                  alt="Somaliland National Museum Building"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-red-500 mt-1 flex-shrink-0" />
                  <div className="text-gray-700 text-sm">
                    <p className="font-semibold">Address</p>
                    <p>26 June Street, Hargeisa, Somaliland</p>
                    <p className="mt-1">
                      Open daily 9:00 AM – 5:00 PM (Friday 2:00 PM – 5:00 PM)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif font-semibold text-green-800">
              Our Journey
            </h2>
            <div className="w-20 h-1 bg-red-500 mx-auto mt-2" />
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-green-200" />
            <div className="space-y-10">
              {timeline.map((item, idx) => (
                <div
                  key={idx}
                  className={`relative flex flex-col lg:flex-row ${
                    idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  } items-center gap-6`}
                >
                  <div className="w-full lg:w-5/12">
                    <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-red-500">
                      <h3 className="text-lg font-bold text-green-800">
                        {item.year}
                      </h3>
                      <p className="font-semibold text-gray-800">
                        {item.title}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="hidden lg:block w-2/12 text-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mx-auto shadow" />
                  </div>
                  <div className="w-full lg:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif font-semibold text-green-800">
              Our Core Values
            </h2>
            <div className="w-20 h-1 bg-red-500 mx-auto mt-2" />
            <p className="text-gray-600 max-w-xl mx-auto mt-3">
              Guiding principles that shape everything we do.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((val, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-xl text-center shadow-sm hover:shadow-md transition border border-gray-100"
              >
                <val.icon className="w-10 h-10 text-red-500 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-green-800 mb-1">
                  {val.title}
                </h3>
                <p className="text-gray-500 text-sm">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Director's Message */}
      <section className="py-12 md:py-16 bg-green-900 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-1 flex justify-center">
              <div className="w-36 h-36 rounded-full bg-green-700 flex items-center justify-center overflow-hidden">
                <GiPeaceDove size={60} className="text-red-400" />
              </div>
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-serif font-semibold mb-2">
                Message from the Director
              </h2>
              <div className="w-16 h-0.5 bg-red-400 mb-4" />
              <p className="text-green-100 leading-relaxed mb-3 text-sm md:text-base">
                "Welcome to the National Museum of Somaliland. Our institution
                is not just a building full of old objects; it is a living
                testament to the resilience, creativity, and dignity of the
                Somali people."
              </p>
              <p className="text-green-100 leading-relaxed mb-3 text-sm md:text-base">
                "We invite you to explore, learn, and connect with your
                heritage. Whether you are a student, a researcher, or a curious
                visitor, you will find a home here."
              </p>
              <p className="font-semibold text-red-300 mt-3">
                — DG. Abdirizak Mohamed Farah, Director General
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Opening of the Museum */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-green-800 text-center mb-3">
              The Opening of the Museum
            </h2>
            <div className="w-24 h-1 bg-red-500 mx-auto mb-8" />

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The National Museum of Somaliland was officially inaugurated
                  on <strong className="text-green-800">29 July 2024</strong> by{" "}
                  <strong className="text-green-800">
                    President Muse Bihi Abdi
                  </strong>
                  . The ceremony marked the culmination of a major construction
                  project that began in 2019, when the foundation stone was laid
                  on 26 October.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The new museum complex features two six‑story buildings,
                  designed by architect Rashid Ali of Rio Architects and built
                  under the supervision of the Board of Public Building. It is
                  located on 26 June Street in Hargeisa.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Today, the museum stands as a symbol of national pride and
                  cultural resilience, welcoming thousands of visitors each
                  year. The founding vision remains: to protect Somaliland's
                  memory and share it with future generations.
                </p>
              </div>

              {/* YouTube embed */}
              <div className="aspect-video rounded-xl overflow-hidden shadow-xl bg-gray-900">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/Y4Ztnf3LVF4"
                  title="Opening of Somaliland National Museum"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience the Museum */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-green-50 to-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-green-800 mb-3">
              Experience the Museum
            </h2>
            <div className="w-20 h-1 bg-red-500 mx-auto mb-4" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
              Plan your visit or support our mission to preserve Somaliland's
              heritage.
            </p>
            <div className="flex flex-wrap justify-center gap-5">
              <a
                href="/visit"
                className="btn-primary px-8 py-3 text-base shadow-md hover:shadow-lg transition"
              >
                Plan Your Visit
              </a>
              <a
                href="/contact"
                className="btn-outline px-8 py-3 text-base border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}