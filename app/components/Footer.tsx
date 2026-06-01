"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiFacebook, FiTwitter, FiInstagram, FiMail, FiPhone, FiMapPin, FiArrowUp, FiHeart } from "react-icons/fi";
import { useLanguage } from "./LanguageProvider";

const Footer = () => {
  const { t } = useLanguage();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [email, setEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log("Newsletter signup:", email);
      setNewsletterSubmitted(true);
      setEmail("");
      setTimeout(() => setNewsletterSubmitted(false), 3000);
    }
  };

  const quickLinks = [
    { href: "/collections", label: t("nav.collections") },
    { href: "/visit", label: t("nav.visit") },
    { href: "/contact", label: t("contact.title") },
    { href: "/museum/about", label: "About Us" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/accessibility", label: "Accessibility" },
  ];

  const socialLinks = [
    { href: "#", icon: FiFacebook, label: "Facebook", color: "#1877f2" },
    { href: "#", icon: FiTwitter, label: "Twitter", color: "#1da1f2" },
    { href: "#", icon: FiInstagram, label: "Instagram", color: "#e4405f" },
  ];

  return (
    <>
      <footer className="relative bg-red text-white overflow-hidden">
        {/* Subtle star pattern overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M12 2L15 9H22L16 14L19 21L12 16.5L5 21L8 14L2 9H9L12 2Z'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "1.8rem",
          }}
        />

        <div className="container-custom relative z-10 py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Logo + Museum Info & Contact */}
            <div className="space-y-5">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative h-12 w-12 md:h-14 md:w-14">
                  <Image
                    src="/logo.png"
                    alt="Somaliland National Museum Logo"
                    fill
                    className="object-contain drop-shadow-md"
                    priority
                  />
                </div>
                <div>
                  <h3 className="font-serif text-lg md:text-xl font-bold tracking-tight text-white group-hover:text-white/90 transition">
                    Somaliland National<br />Museum
                  </h3>
                  <p className="text-xs text-white/70">Matxafka Qaranka Somaliland</p>
                </div>
              </Link>

              <address className="not-italic space-y-3 text-white/85 text-sm md:text-base">
                <p className="flex items-start gap-3 hover:text-white transition-colors duration-200">
                  <FiMapPin className="mt-0.5 flex-shrink-0 text-white/70" size={18} />
                  <span>Main Road, Hargeisa, Somaliland</span>
                </p>
                <p className="flex items-center gap-3 hover:text-white transition-colors duration-200">
                  <FiPhone className="text-white/70" size={18} />
                  <a href="tel:+252636819294" className="hover:underline">+252 63 681 9294</a>
                </p>
                <p className="flex items-center gap-3 hover:text-white transition-colors duration-200">
                  <FiMail className="text-white/70" size={18} />
                  <a href="mailto:info@somalilandmuseum.org" className="hover:underline">
                    info@somalilandmuseum.org
                  </a>
                </p>
              </address>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="font-serif text-xl font-bold mb-5 text-white relative inline-block after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-10 after:h-0.5 after:bg-white/40">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/80 hover:text-white transition-all duration-200 hover:translate-x-1 inline-block text-sm md:text-base"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Social Media & Opening Hours */}
            <div>
              <h3 className="font-serif text-xl font-bold mb-5 text-white relative inline-block after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-10 after:h-0.5 after:bg-white/40">
                Connect
              </h3>
              <div className="flex gap-4 mb-5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="group relative rounded-full bg-white/10 p-2.5 transition-all duration-300 hover:scale-110 hover:bg-white/25 hover:shadow-lg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <social.icon size={20} className="text-white" />
                  </a>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                  <FiHeart className="text-red-300" size={14} /> Museum Hours
                </h4>
                <p className="text-white/70 text-xs space-y-1">
                  <span className="block">Tue–Sat: 9:00 AM – 5:00 PM</span>
                  <span className="block">Sun: 12:00 PM – 5:00 PM</span>
                  <span className="block">Mon: Closed</span>
                </p>
              </div>
            </div>

            {/* Column 4: Newsletter & Accreditation */}
            <div>
              <h3 className="font-serif text-xl font-bold mb-5 text-white relative inline-block after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-10 after:h-0.5 after:bg-white/40">
                Stay Updated
              </h3>
              <p className="text-white/80 text-sm mb-4">
                Subscribe for news, events, and exclusive updates.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="mb-6">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 px-4 py-2.5 rounded-lg bg-white text-gray-800 placeholder-gray-500 border-0 focus:outline-none focus:ring-2 focus:ring-white/70 shadow-md text-sm"
                  />
                  <button
                    type="submit"
                    className="bg-white text-red font-semibold px-5 py-2.5 rounded-lg text-sm hover:bg-gray-100 transition-all duration-200 hover:scale-[1.02] shadow-md"
                  >
                    Subscribe
                  </button>
                </div>
                {newsletterSubmitted && (
                  <p className="text-green-200 text-xs mt-2 animate-pulse">✓ Thank you for subscribing!</p>
                )}
              </form>
              <div className="space-y-3 mt-6">
                <div className="rounded-lg bg-white/10 p-3 text-center backdrop-blur-sm border border-white/10">
                  <p className="text-sm font-semibold flex items-center justify-center gap-2 text-white">
                    <FiHeart className="text-red-300" size={14} /> Member of
                  </p>
                  <p className="text-xs text-white/70 mt-1">International Council of Museums (ICOM)</p>
                </div>
                <div className="rounded-lg bg-white/5 p-2 text-center">
                  <p className="text-xs text-white/80">© {new Date().getFullYear()} Somaliland National Museum</p>
                  <p className="text-xs text-white/60">Ministry of Tourism & Culture</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom legal row */}
          <div className="mt-12 pt-6 border-t border-white/20 text-center text-sm text-white/70 flex flex-col md:flex-row justify-between items-center gap-3">
            <p>{t("footer.copyright")}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/privacy" className="hover:text-white transition-colors text-xs md:text-sm">Privacy Policy</Link>
              <Link href="/accessibility" className="hover:text-white transition-colors text-xs md:text-sm">Accessibility</Link>
              <Link href="/terms" className="hover:text-white transition-colors text-xs md:text-sm">Terms of Use</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 bg-black/60 backdrop-blur-md hover:bg-black text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white border border-white/30"
          aria-label="Back to top"
        >
          <FiArrowUp size={22} />
        </button>
      )}
    </>
  );
};

export default Footer;