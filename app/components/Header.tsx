// app/components/Header.tsx
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { FiMenu, FiX, FiChevronDown, FiGlobe, FiSearch, FiCalendar } from "react-icons/fi";
import { useLanguage } from "./LanguageProvider";
import BookingModal from "./BookingModal";

// 🔹 Static link arrays – moved outside to avoid re‑creation
const collectionsLinks = [
  { href: "/collections/library", label: "Library" },
  { href: "/collections/oral-history", label: "Oral History" },
];

const newsLinks = [
  { href: "/news", label: "News" },
  { href: "/events", label: "Events" }, // will be replaced with t("nav.events") inside component
];

const museumLinks = [
  { href: "/museum/about", label: "About" },
  { href: "/museum/history", label: "History" },
  { href: "/museum/leadership", label: "Leadership" },
];

const visitLinks = [
  { href: "/visit/hours", label: "Hours" },
  { href: "/visit/location", label: "Location" },
  { href: "/visit/tickets", label: "Tickets" },
];

const languages = [
  { code: "en", label: "English" },
  { code: "so", label: "Soomaali" },
  { code: "ar", label: "العربية" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCollectionsDropdownOpen, setIsCollectionsDropdownOpen] = useState(false);
  const [isMuseumDropdownOpen, setIsMuseumDropdownOpen] = useState(false);
  const [isVisitDropdownOpen, setIsVisitDropdownOpen] = useState(false);
  const [isNewsDropdownOpen, setIsNewsDropdownOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const headerRef = useRef<HTMLElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const scrollRAFRef = useRef<number | null>(null);

  // 🔹 Throttled scroll handler using requestAnimationFrame
  const handleScroll = useCallback(() => {
    if (scrollRAFRef.current) return;
    scrollRAFRef.current = requestAnimationFrame(() => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 10);
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
      scrollRAFRef.current = null;
    });
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollRAFRef.current) {
        cancelAnimationFrame(scrollRAFRef.current);
        scrollRAFRef.current = null;
      }
    };
  }, [handleScroll]);

  // Close menu, lang dropdown, search on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setIsLangDropdownOpen(false);
    setIsSearchActive(false);
    setSearchQuery("");
  }, [pathname]);

  // Click outside language dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setIsLangDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Click outside search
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

  // Focus input when search opens
  useEffect(() => {
    if (isSearchActive && searchInputRef.current) searchInputRef.current.focus();
  }, [isSearchActive]);

  // Escape key to close search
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

  // Toggle handlers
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
  const toggleBooking = () => setIsBookingOpen(!isBookingOpen);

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

  // Build dynamic labels with translations
  const newsLinksWithTranslation = newsLinks.map(link => ({
    ...link,
    label: link.href === "/events" ? t("nav.events") : link.label,
  }));

  const museumLinksWithTranslation = museumLinks.map(link => ({
    ...link,
    label: link.href === "/museum/about" ? t("nav.about") : link.href === "/museum/history" ? t("nav.history") : link.label,
  }));

  const isActive = (path: string) => pathname === path;
  const headerBgClass = isScrolled ? "bg-green/80 backdrop-blur-md shadow-lg" : "bg-green";

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ease-in-out ${headerBgClass} ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            isScrolled ? "py-2 md:py-3" : "py-3 md:py-4"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 group flex-shrink min-w-0"
            onClick={closeMenu}
          >
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 md:h-12 md:w-12 transition-transform group-hover:scale-105 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Somaliland National Museum Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="font-serif text-xs sm:text-sm md:text-base lg:text-lg font-bold text-white group-hover:text-white/90 transition leading-tight break-words">
                Somaliland National Museum
              </h1>
              <p className="hidden xs:block text-[10px] sm:text-xs text-white/80 leading-tight">
                Matxafka Qaranka Somaliland
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-2">
            <Link
              href="/"
              className={`px-2 xl:px-3 py-2 text-white text-sm xl:text-base transition relative whitespace-nowrap ${
                isActive("/")
                  ? "after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:bg-white after:rounded-full"
                  : "hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70"
              }`}
            >
              {t("nav.home")}
            </Link>

            {/* Collections Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsCollectionsDropdownOpen(true)}
              onMouseLeave={() => setIsCollectionsDropdownOpen(false)}
            >
              <Link
                href="/collections"
                className={`flex items-center gap-1 px-2 xl:px-3 py-2 text-white text-sm xl:text-base transition relative whitespace-nowrap ${
                  isActive("/collections")
                    ? "after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:bg-white after:rounded-full"
                    : "hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70"
                }`}
              >
                <span>{t("nav.collections")}</span>
                <FiChevronDown
                  className={`text-xs transition-transform ${
                    isCollectionsDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </Link>
              <div
                className={`absolute left-0 top-full w-52 rounded-md bg-white shadow-xl transition-all duration-200 origin-top-left z-50 ${
                  isCollectionsDropdownOpen
                    ? "opacity-100 scale-100 visible"
                    : "opacity-0 scale-95 invisible"
                }`}
              >
                {collectionsLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2 text-gray-800 hover:bg-green/10 hover:text-green text-sm"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* News Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsNewsDropdownOpen(true)}
              onMouseLeave={() => setIsNewsDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 px-2 xl:px-3 py-2 text-white text-sm xl:text-base transition relative whitespace-nowrap hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70">
                <span>{t("nav.news")}</span>
                <FiChevronDown
                  className={`text-xs transition-transform ${
                    isNewsDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`absolute left-0 top-full w-52 rounded-md bg-white shadow-xl transition-all duration-200 origin-top-left z-50 ${
                  isNewsDropdownOpen
                    ? "opacity-100 scale-100 visible"
                    : "opacity-0 scale-95 invisible"
                }`}
              >
                {newsLinksWithTranslation.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2 text-gray-800 hover:bg-green/10 hover:text-green text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Museum Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsMuseumDropdownOpen(true)}
              onMouseLeave={() => setIsMuseumDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 px-2 xl:px-3 py-2 text-white text-sm xl:text-base transition relative whitespace-nowrap hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70">
                <span>{t("nav.museum")}</span>
                <FiChevronDown
                  className={`text-xs transition-transform ${
                    isMuseumDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`absolute left-0 top-full w-52 rounded-md bg-white shadow-xl transition-all duration-200 origin-top-left z-50 ${
                  isMuseumDropdownOpen
                    ? "opacity-100 scale-100 visible"
                    : "opacity-0 scale-95 invisible"
                }`}
              >
                {museumLinksWithTranslation.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2 text-gray-800 hover:bg-green/10 hover:text-green text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Visit Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsVisitDropdownOpen(true)}
              onMouseLeave={() => setIsVisitDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 px-2 xl:px-3 py-2 text-white text-sm xl:text-base transition relative whitespace-nowrap hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70">
                <span>{t("nav.visit")}</span>
                <FiChevronDown
                  className={`text-xs transition-transform ${
                    isVisitDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`absolute left-0 top-full w-52 rounded-md bg-white shadow-xl transition-all duration-200 origin-top-left z-50 ${
                  isVisitDropdownOpen
                    ? "opacity-100 scale-100 visible"
                    : "opacity-0 scale-95 invisible"
                }`}
              >
                {visitLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2 text-gray-800 hover:bg-green/10 hover:text-green text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              className={`px-2 xl:px-3 py-2 text-white text-sm xl:text-base transition relative whitespace-nowrap ${
                isActive("/contact")
                  ? "after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:bg-white after:rounded-full"
                  : "hover:after:absolute hover:after:bottom-0 hover:after:left-2 hover:after:right-2 hover:after:h-0.5 hover:after:bg-white/70"
              }`}
            >
              {t("contact.title")}
            </Link>

            {/* Book Visit Button - Desktop */}
            <button
              onClick={toggleBooking}
              className="ml-2 flex items-center gap-2 px-4 py-2 bg-white text-green font-semibold rounded-full hover:bg-gray-100 transition shadow-md"
            >
              <FiCalendar size={16} />
              <span>Book Visit</span>
            </button>
          </nav>

          {/* Right side icons */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <button
              ref={searchButtonRef}
              onClick={toggleSearch}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Search"
            >
              <FiSearch className="text-white" size={18} />
            </button>

            <div className="relative" ref={langDropdownRef}>
              <button
                onClick={toggleLangDropdown}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Change language"
              >
                <FiGlobe className="text-white" size={18} />
              </button>
              <div
                className={`absolute right-0 top-full mt-2 w-32 rounded-md bg-white shadow-lg overflow-hidden transition-all duration-200 origin-top-right z-50 ${
                  isLangDropdownOpen
                    ? "opacity-100 scale-100 visible"
                    : "opacity-0 scale-95 invisible"
                }`}
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang.code as "en" | "so" | "ar")}
                    className={`w-full text-left px-4 py-2 text-sm transition hover:bg-green/10 min-h-[44px] ${
                      language === lang.code
                        ? "bg-green/20 text-green font-semibold"
                        : "text-gray-800"
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              className="text-white lg:hidden p-2 rounded-md hover:bg-white/10 transition min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>

        {/* Inline Search Bar */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isSearchActive ? "max-h-48 pb-4" : "max-h-0"
          }`}
        >
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="flex-1 w-full relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search artifacts, exhibitions, news..."
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white text-gray-800 placeholder-gray-500 border-0 focus:outline-none focus:ring-2 focus:ring-green shadow-md text-base"
              />
            </div>
            <div className="flex gap-2 justify-end sm:justify-start">
              <button
                type="submit"
                className="bg-white text-green font-semibold px-5 py-2 rounded-lg hover:bg-gray-100 transition shadow-md min-h-[44px]"
              >
                Search
              </button>
              <button
                type="button"
                onClick={closeSearch}
                className="text-white hover:text-white/80 p-2 rounded-full hover:bg-white/10 transition min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Close search"
              >
                <FiX size={20} />
              </button>
            </div>
          </form>
          <p className="text-xs text-white/70 mt-2 hidden sm:block">Press ESC to close</p>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-y-auto transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-[calc(100vh-80px)] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col space-y-2 pb-6 pt-3">
            <Link
              href="/"
              className="text-white py-3 px-3 rounded-md hover:bg-white/10 transition text-base"
              onClick={closeMenu}
            >
              {t("nav.home")}
            </Link>

            {/* Mobile Collections */}
            <div>
              <div className="flex items-center justify-between">
                <Link
                  href="/collections"
                  className="text-white py-3 px-3 rounded-md hover:bg-white/10 transition text-base flex-1"
                  onClick={closeMenu}
                >
                  {t("nav.collections")}
                </Link>
                <button
                  onClick={() => setIsCollectionsDropdownOpen(!isCollectionsDropdownOpen)}
                  className="p-3 text-white hover:bg-white/10 rounded-md"
                  aria-label="Toggle collections submenu"
                >
                  <FiChevronDown
                    className={`transition-transform ${
                      isCollectionsDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
              <div
                className={`ml-4 mt-1 space-y-1 overflow-hidden transition-all duration-200 ${
                  isCollectionsDropdownOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {collectionsLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block py-3 px-3 text-white/80 rounded-md hover:bg-white/10 hover:text-white transition text-base"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile News */}
            <div>
              <button
                onClick={() => setIsNewsDropdownOpen(!isNewsDropdownOpen)}
                className="flex w-full items-center justify-between text-white py-3 px-3 rounded-md hover:bg-white/10 transition text-base"
              >
                <span>{t("nav.news")}</span>
                <FiChevronDown
                  className={`transition-transform ${
                    isNewsDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`ml-4 mt-1 space-y-1 overflow-hidden transition-all duration-200 ${
                  isNewsDropdownOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {newsLinksWithTranslation.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block py-3 px-3 text-white/80 rounded-md hover:bg-white/10 hover:text-white transition text-base"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Museum */}
            <div>
              <button
                onClick={() => setIsMuseumDropdownOpen(!isMuseumDropdownOpen)}
                className="flex w-full items-center justify-between text-white py-3 px-3 rounded-md hover:bg-white/10 transition text-base"
              >
                <span>{t("nav.museum")}</span>
                <FiChevronDown
                  className={`transition-transform ${
                    isMuseumDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`ml-4 mt-1 space-y-1 overflow-hidden transition-all duration-200 ${
                  isMuseumDropdownOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {museumLinksWithTranslation.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block py-3 px-3 text-white/80 rounded-md hover:bg-white/10 hover:text-white transition text-base"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Visit */}
            <div>
              <button
                onClick={() => setIsVisitDropdownOpen(!isVisitDropdownOpen)}
                className="flex w-full items-center justify-between text-white py-3 px-3 rounded-md hover:bg-white/10 transition text-base"
              >
                <span>{t("nav.visit")}</span>
                <FiChevronDown
                  className={`transition-transform ${
                    isVisitDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`ml-4 mt-1 space-y-1 overflow-hidden transition-all duration-200 ${
                  isVisitDropdownOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {visitLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block py-3 px-3 text-white/80 rounded-md hover:bg-white/10 hover:text-white transition text-base"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              className="text-white py-3 px-3 rounded-md hover:bg-white/10 transition text-base"
              onClick={closeMenu}
            >
              {t("contact.title")}
            </Link>

            {/* Book Visit - Mobile */}
            <button
              onClick={() => {
                toggleBooking();
                closeMenu();
              }}
              className="mt-2 flex items-center justify-center gap-2 w-full py-3 px-4 bg-white text-green font-bold rounded-lg hover:bg-gray-100 transition"
            >
              <FiCalendar size={18} />
              <span>Book Visit</span>
            </button>
          </nav>
        </div>
      </div>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </header>
  );
};

export default Header;