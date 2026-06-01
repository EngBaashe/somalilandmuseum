"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { FiMenu, FiX, FiChevronDown, FiGlobe, FiSearch } from "react-icons/fi";
import { useLanguage } from "./LanguageProvider";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMuseumDropdownOpen, setIsMuseumDropdownOpen] = useState(false);
  const [isVisitDropdownOpen, setIsVisitDropdownOpen] = useState(false);
  const [isNewsDropdownOpen, setIsNewsDropdownOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const headerRef = useRef<HTMLElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  // Scroll & menu behaviour (unchanged)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 10);
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsLangDropdownOpen(false);
    setIsSearchActive(false);
    setSearchQuery("");
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setIsLangDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleClickOutsideSearch = (event: MouseEvent) => {
      if (isSearchActive && searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        if (searchButtonRef.current && searchButtonRef.current.contains(event.target as Node)) return;
        setIsSearchActive(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("mousedown", handleClickOutsideSearch);
    return () => document.removeEventListener("mousedown", handleClickOutsideSearch);
  }, [isSearchActive]);

  useEffect(() => {
    if (isSearchActive && searchInputRef.current) searchInputRef.current.focus();
  }, [isSearchActive]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSearchActive) {
        setIsSearchActive(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isSearchActive]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleLangDropdown = () => setIsLangDropdownOpen(!isLangDropdownOpen);
  const toggleSearch = () => {
    setIsSearchActive(!isSearchActive);
    if (!isSearchActive) setSearchQuery("");
  };
  const closeSearch = () => {
    setIsSearchActive(false);
    setSearchQuery("");
  };

  const handleLanguageSelect = (lang: "en" | "so" | "ar") => {
    setLanguage(lang);
    setIsLangDropdownOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      closeSearch();
    }
  };

  // --- New navigation order ---
  // Museum and Visit remain dropdowns; News & Events dropdown; Contact is direct link.
  const newsLinks = [
    { href: "/news", label: "News" },
    { href: "/events", label: t("nav.events") },
  ];
  const museumLinks = [
    { href: "/museum/about", label: t("nav.about") },
    { href: "/museum/history", label: t("nav.history") },
    { href: "/museum/leadership", label: "Leadership" },
  ];
  const visitLinks = [
    { href: "/visit/hours", label: "Hours" },
    { href: "/visit/location", label: "Location" },
    { href: "/visit/tickets", label: "Tickets" },
  ];

  const isActive = (path: string) => pathname === path;
  const headerBgClass = isScrolled ? "bg-green/80 backdrop-blur-md shadow-lg" : "bg-green";

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ease-in-out ${headerBgClass} ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container-custom">
        <div className={`flex items-center justify-between transition-all duration-300 ${
          isScrolled ? "py-2 md:py-3 lg:py-3" : "py-4 md:py-5 lg:py-6"
        }`}>
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group flex-shrink-0" onClick={closeMenu}>
            <div className="relative h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 transition-transform group-hover:scale-105">
              <Image src="/logo.png" alt="Somaliland National Museum Logo" fill className="object-contain" priority />
            </div>
            <div>
              <h1 className="font-serif text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white group-hover:text-white/90 transition whitespace-nowrap">
                Somaliland National Museum
              </h1>
              <p className="text-xs text-white/80 whitespace-nowrap">Matxafka Qaranka Somaliland</p>
            </div>
          </Link>

          {/* Desktop Navigation - new order */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-3">
            {/* 1. Home */}
            <Link href="/" className={`px-3 py-2 text-white transition-all duration-200 relative ${
              isActive("/") ? "after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:bg-white after:rounded-full" : "hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70"
            }`}>
              {t("nav.home")}
            </Link>

            {/* 2. Collections */}
            <Link href="/collections" className={`px-3 py-2 text-white transition-all duration-200 relative ${
              isActive("/collections") ? "after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:bg-white after:rounded-full" : "hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70"
            }`}>
              {t("nav.collections")}
            </Link>

            {/* 3. News & Events Dropdown */}
            <div className="relative" onMouseEnter={() => setIsNewsDropdownOpen(true)} onMouseLeave={() => setIsNewsDropdownOpen(false)}>
              <button className="flex items-center space-x-1 px-3 py-2 text-white transition-all duration-200 relative hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70">
                <span>{t("nav.news")}</span>
                <FiChevronDown className={`text-sm transition-transform ${isNewsDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              <div className={`absolute left-0 top-full w-56 rounded-md bg-white shadow-xl transition-all duration-200 origin-top-left ${
                isNewsDropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
              }`}>
                {newsLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block px-4 py-2 text-gray-800 hover:bg-green/10 hover:text-green">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* 4. Museum Dropdown */}
            <div className="relative" onMouseEnter={() => setIsMuseumDropdownOpen(true)} onMouseLeave={() => setIsMuseumDropdownOpen(false)}>
              <button className="flex items-center space-x-1 px-3 py-2 text-white transition-all duration-200 relative hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70">
                <span>{t("nav.museum")}</span>
                <FiChevronDown className={`text-sm transition-transform ${isMuseumDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              <div className={`absolute left-0 top-full w-56 rounded-md bg-white shadow-xl transition-all duration-200 origin-top-left ${
                isMuseumDropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
              }`}>
                {museumLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block px-4 py-2 text-gray-800 hover:bg-green/10 hover:text-green">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* 5. Visit Dropdown */}
            <div className="relative" onMouseEnter={() => setIsVisitDropdownOpen(true)} onMouseLeave={() => setIsVisitDropdownOpen(false)}>
              <button className="flex items-center space-x-1 px-3 py-2 text-white transition-all duration-200 relative hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70">
                <span>{t("nav.visit")}</span>
                <FiChevronDown className={`text-sm transition-transform ${isVisitDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              <div className={`absolute left-0 top-full w-56 rounded-md bg-white shadow-xl transition-all duration-200 origin-top-left ${
                isVisitDropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
              }`}>
                {visitLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block px-4 py-2 text-gray-800 hover:bg-green/10 hover:text-green">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* 6. Contact (direct link) */}
            <Link href="/contact" className={`px-3 py-2 text-white transition-all duration-200 relative ${
              isActive("/contact") ? "after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:bg-white after:rounded-full" : "hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70"
            }`}>
              {t("contact.title")}
            </Link>
          </nav>

          {/* Right side icons - improved spacing */}
          <div className="flex items-center gap-x-4 md:gap-x-6">
            <button
              ref={searchButtonRef}
              onClick={toggleSearch}
              className={`flex items-center justify-center p-2 rounded-full transition-all duration-200 ${
                isSearchActive ? "bg-white/30" : "bg-white/10 hover:bg-white/20"
              }`}
              aria-label="Search"
            >
              <FiSearch className="text-white" size={20} />
            </button>
            <div className="relative" ref={langDropdownRef}>
              <button onClick={toggleLangDropdown} className="flex items-center justify-center p-2 rounded-full bg-white/10 hover:bg-white/20 transition">
                <FiGlobe className="text-white" size={20} />
              </button>
              <div className={`absolute right-0 top-full mt-2 w-32 rounded-md bg-white shadow-lg overflow-hidden transition-all duration-200 origin-top-right z-50 ${
                isLangDropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
              }`}>
                {[
                  { code: "en", label: "English" },
                  { code: "so", label: "Soomaali" },
                  { code: "ar", label: "العربية" },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang.code as "en" | "so" | "ar")}
                    className={`w-full text-left px-4 py-2 text-sm transition hover:bg-green/10 ${
                      language === lang.code ? "bg-green/20 text-green font-semibold" : "text-gray-800"
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
            <button className="text-white lg:hidden p-2 rounded-md hover:bg-white/10 transition" onClick={toggleMenu} aria-label="Toggle menu">
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Inline Search Bar (unchanged) */}
        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isSearchActive ? "max-h-40 pb-4 md:pb-5" : "max-h-0"}`}>
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="flex-1 w-full relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input ref={searchInputRef} type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search artifacts, exhibitions, news..." className="w-full pl-10 pr-4 py-3 rounded-lg bg-white text-gray-800 placeholder-gray-500 border-0 focus:outline-none focus:ring-2 focus:ring-green shadow-md" />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary whitespace-nowrap">Search</button>
              <button type="button" onClick={closeSearch} className="text-white hover:text-white/80 p-2 rounded-full hover:bg-white/10 transition"><FiX size={20} /></button>
            </div>
          </form>
          <p className="text-xs text-white/70 mt-2">Press ESC to close</p>
        </div>

        {/* Mobile Navigation - same order as desktop */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}>
          <nav className="flex flex-col space-y-3 pb-6 pt-2">
            <Link href="/" className="text-white py-2 px-3 rounded-md hover:bg-white/10 transition" onClick={closeMenu}>{t("nav.home")}</Link>
            <Link href="/collections" className="text-white py-2 px-3 rounded-md hover:bg-white/10 transition" onClick={closeMenu}>{t("nav.collections")}</Link>

            {/* Mobile News Dropdown */}
            <div>
              <button onClick={() => setIsNewsDropdownOpen(!isNewsDropdownOpen)} className="flex w-full items-center justify-between text-white py-2 px-3 rounded-md hover:bg-white/10 transition">
                <span>{t("nav.news")}</span>
                <FiChevronDown className={`transition-transform ${isNewsDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              <div className={`ml-4 mt-2 space-y-2 overflow-hidden transition-all duration-200 ${isNewsDropdownOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                {newsLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block py-2 px-3 text-white/80 rounded-md hover:bg-white/10 hover:text-white transition" onClick={closeMenu}>{link.label}</Link>
                ))}
              </div>
            </div>

            {/* Mobile Museum Dropdown */}
            <div>
              <button onClick={() => setIsMuseumDropdownOpen(!isMuseumDropdownOpen)} className="flex w-full items-center justify-between text-white py-2 px-3 rounded-md hover:bg-white/10 transition">
                <span>{t("nav.museum")}</span>
                <FiChevronDown className={`transition-transform ${isMuseumDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              <div className={`ml-4 mt-2 space-y-2 overflow-hidden transition-all duration-200 ${isMuseumDropdownOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                {museumLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block py-2 px-3 text-white/80 rounded-md hover:bg-white/10 hover:text-white transition" onClick={closeMenu}>{link.label}</Link>
                ))}
              </div>
            </div>

            {/* Mobile Visit Dropdown */}
            <div>
              <button onClick={() => setIsVisitDropdownOpen(!isVisitDropdownOpen)} className="flex w-full items-center justify-between text-white py-2 px-3 rounded-md hover:bg-white/10 transition">
                <span>{t("nav.visit")}</span>
                <FiChevronDown className={`transition-transform ${isVisitDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              <div className={`ml-4 mt-2 space-y-2 overflow-hidden transition-all duration-200 ${isVisitDropdownOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                {visitLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block py-2 px-3 text-white/80 rounded-md hover:bg-white/10 hover:text-white transition" onClick={closeMenu}>{link.label}</Link>
                ))}
              </div>
            </div>

            <Link href="/contact" className="text-white py-2 px-3 rounded-md hover:bg-white/10 transition" onClick={closeMenu}>{t("contact.title")}</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;