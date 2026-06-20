'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  FiCalendar,
  FiMapPin,
  FiArrowRight,
  FiTag,
  FiSearch,
  FiX,
  FiDollarSign,
  FiExternalLink,
  FiAlertCircle,
  FiArrowLeft,
} from 'react-icons/fi';
import BookingModal from '@/app/components/BookingModal';

const ITEMS_PER_PAGE = 6;

const statusColors: Record<string, string> = {
  upcoming: 'bg-blue-100 text-blue-800',
  ongoing: 'bg-green-100 text-green-800',
  'sold out': 'bg-red-100 text-red-800',
  free: 'bg-green-100 text-green-800',
  'registration required': 'bg-amber-100 text-amber-800',
};

interface Event {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  location: string;
  price: string;
  image: string;
  status?: string;
  mapLink?: string;
  registrationUrl?: string;
  isUpcoming?: boolean;
}

interface EventsClientProps {
  initialEvents: Event[];
}

export default function EventsClient({ initialEvents }: EventsClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialSearch = searchParams.get('search') || '';
  const initialPage = parseInt(searchParams.get('page') || '1', 10);
  const initialFilter = searchParams.get('filter') || 'all';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>(initialFilter as any);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<{ title: string; slug: string } | null>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);

  // Dynamic header height for sticky bar
  useEffect(() => {
    const header = document.querySelector('header');
    if (!header) return;

    const updateHeaderHeight = () => {
      setHeaderHeight(header.getBoundingClientRect().height);
    };

    updateHeaderHeight();

    const resizeObserver = new ResizeObserver(updateHeaderHeight);
    resizeObserver.observe(header);
    window.addEventListener('scroll', updateHeaderHeight);
    window.addEventListener('resize', updateHeaderHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', updateHeaderHeight);
      window.removeEventListener('resize', updateHeaderHeight);
    };
  }, []);

  const openRegistrationModal = (eventTitle: string, eventSlug: string) => {
    setSelectedEvent({ title: eventTitle, slug: eventSlug });
    setIsBookingModalOpen(true);
  };

  // Filter events (now using initialEvents prop)
  const filteredEvents = initialEvents.filter((event) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      event.title.toLowerCase().includes(term) ||
      event.excerpt.toLowerCase().includes(term) ||
      event.category.toLowerCase().includes(term) ||
      event.location.toLowerCase().includes(term);

    let matchesFilter = true;
    if (filter === 'upcoming') matchesFilter = event.isUpcoming === true;
    if (filter === 'past') matchesFilter = event.isUpcoming === false;

    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedEvents = filteredEvents.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Update URL
  const updateUrl = useCallback(
    (search: string, page: number, f: string) => {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (page > 1) params.set('page', page.toString());
      if (f !== 'all') params.set('filter', f);
      router.push(`${pathname}${params.toString() ? `?${params}` : ''}`, { scroll: false });
    },
    [pathname, router]
  );

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
    updateUrl(value, 1, filter);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setCurrentPage(1);
    updateUrl('', 1, filter);
  };

  const handleFilterChange = (newFilter: 'all' | 'upcoming' | 'past') => {
    setFilter(newFilter);
    setCurrentPage(1);
    updateUrl(searchTerm, 1, newFilter);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    updateUrl(searchTerm, page, filter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync with URL on back/forward
  useEffect(() => {
    const search = searchParams.get('search') || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const f = searchParams.get('filter') || 'all';
    setSearchTerm(search);
    setCurrentPage(page);
    setFilter(f as any);
  }, [searchParams]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="bg-white text-charcoal">
      {/* Breadcrumb */}
      <div className="border-b border-green-100/60 bg-green-50/30">
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav className="flex flex-wrap items-center gap-1 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-green-700 hover:text-green-900 transition">Home</Link>
              <span className="text-green-300">/</span>
              <span className="text-green-800/80 font-medium" aria-current="page">Events</span>
            </nav>
            <Link
              href="/collections"
              className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-900 transition shrink-0"
            >
              <FiArrowLeft size={14} /> Back to Collections
            </Link>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-green-900 to-green-700 text-white py-16 md:py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-3 drop-shadow">
            Events
          </h1>
          <div className="w-20 h-1 bg-amber-400 mx-auto mb-5" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-green-50/90 px-2">
            Exhibitions, lectures, workshops, and cultural celebrations.
          </p>
        </div>
      </section>

      {/* Sticky search + filter */}
      <div
        ref={filterBarRef}
        className="sticky z-30 bg-white border-b border-green-100/60 shadow-sm"
        style={{ top: `${headerHeight}px` }}
      >
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="relative mb-3">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-400" size={18} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search events by title, category, or location..."
                className="w-full pl-10 pr-10 py-2.5 rounded-full border border-green-200 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 bg-white text-base"
              />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-red-500 transition"
                >
                  <FiX size={18} />
                </button>
              )}
            </div>
            <div className="flex justify-center gap-3 flex-wrap">
              {(['all', 'upcoming', 'past'] as const).map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleFilterChange(opt)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                    filter === opt
                      ? 'bg-green-600 text-white shadow-md'
                      : 'bg-green-50 text-green-700 hover:bg-green-100'
                  }`}
                >
                  {opt === 'all' ? 'All events' : opt === 'upcoming' ? 'Upcoming' : 'Past'}
                </button>
              ))}
            </div>
            <p className="text-sm text-green-600/70 mt-2 text-center">
              {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>
      </div>

      {/* Events grid */}
      <section className="py-12 md:py-16">
        <div className="container-custom px-4 sm:px-6">
          {paginatedEvents.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-green-600/70">No events match your search. Try different keywords or filters.</p>
              <button
                onClick={() => {
                  clearSearch();
                  handleFilterChange('all');
                }}
                className="mt-4 text-amber-600 underline font-medium hover:text-amber-800"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {paginatedEvents.map((event) => (
                  <article
                    key={event.slug}
                    className="bg-white rounded-2xl shadow-sm border border-green-100/60 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group"
                  >
                    <Link href={`/events/${event.slug}`} className="block relative h-56 overflow-hidden">
                      <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </Link>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
                        {event.status && (
                          <span
                            className={`px-2 py-0.5 rounded-full font-semibold ${statusColors[event.status]}`}
                          >
                            <FiAlertCircle size={10} className="inline mr-1" />
                            {event.status.replace('-', ' ').toUpperCase()}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-green-700">
                          <FiCalendar size={12} /> {formatDate(event.date)}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded-full text-green-700">
                          <FiTag size={12} /> {event.category}
                        </span>
                      </div>

                      <h2 className="text-xl font-serif font-bold text-green-800 mb-1 leading-tight">
                        <Link href={`/events/${event.slug}`} className="hover:text-amber-600 transition">
                          {event.title}
                        </Link>
                      </h2>

                      <div className="flex flex-wrap justify-between items-center mb-2">
                        <p className="text-xs text-green-600/70 flex items-center gap-1">
                          <FiMapPin size={12} /> {event.location}
                        </p>
                        <p className="text-xs text-amber-600 font-medium flex items-center gap-1">
                          <FiDollarSign size={12} /> {event.price}
                        </p>
                      </div>

                      {event.mapLink && (
                        <a
                          href={event.mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-amber-600 hover:underline inline-flex items-center gap-1 mb-2"
                        >
                          Get directions <FiExternalLink size={10} />
                        </a>
                      )}

                      <p className="text-green-700/70 text-sm mb-4 flex-1">{event.excerpt}</p>

                      <div className="flex flex-wrap gap-3 mt-auto">
                        <Link
                          href={`/events/${event.slug}`}
                          className="inline-flex items-center gap-1 text-amber-600 font-semibold text-sm hover:gap-2 transition-all"
                        >
                          Learn more <FiArrowRight size={14} />
                        </Link>
                        {event.registrationUrl && (
                          <button
                            onClick={() => openRegistrationModal(event.title, event.slug)}
                            className="text-xs bg-green-600 text-white px-3 py-1 rounded-full hover:bg-green-700 transition"
                          >
                            Register
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-3 mt-12 flex-wrap">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-5 py-2 rounded-full border border-green-200 text-green-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-green-50 transition font-medium"
                  >
                    Previous
                  </button>
                  <div className="flex gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => goToPage(page)}
                        className={`w-10 h-10 rounded-full font-semibold transition ${
                          page === currentPage
                            ? 'bg-green-600 text-white shadow-md'
                            : 'bg-white text-green-700 hover:bg-green-50 border border-green-200'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-5 py-2 rounded-full border border-green-200 text-green-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-green-50 transition font-medium"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        mode="event"
        eventTitle={selectedEvent?.title || ''}
      />
    </div>
  );
}