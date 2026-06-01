'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { events } from './data';
import { 
  FiCalendar, FiMapPin, FiArrowRight, FiTag, FiSearch, FiX, 
  FiDollarSign, FiExternalLink, FiAlertCircle 
} from 'react-icons/fi';

const ITEMS_PER_PAGE = 6;

// Status badge colors
const statusColors: Record<string, string> = {
  upcoming: 'bg-blue-100 text-blue-800',
  ongoing: 'bg-green-100 text-green-800',
  'sold out': 'bg-red-100 text-red-800',
  free: 'bg-green-100 text-green-800',
  'registration required': 'bg-orange-100 text-orange-800',
};

export default function EventsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialSearch = searchParams.get('search') || '';
  const initialPage = parseInt(searchParams.get('page') || '1', 10);
  const initialFilter = searchParams.get('filter') || 'all';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>(initialFilter as any);

  // Filter events
  const filteredEvents = events.filter((event) => {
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
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-deep-green to-green text-white py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('/images/heroimage.jpg')" }} />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4">Events</h1>
          <div className="w-20 h-1 bg-gold mx-auto mb-5" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-beige/90">
            Exhibitions, lectures, workshops, and cultural celebrations.
          </p>
        </div>
      </section>

      {/* Sticky search + filter */}
      <div className="sticky top-[70px] z-40 bg-white/95 backdrop-blur-sm border-b border-beige/30 shadow-sm">
        <div className="container-custom py-5">
          <div className="max-w-3xl mx-auto">
            <div className="relative mb-4">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-charcoal/40" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search events by title, category, or location..."
                className="w-full pl-12 pr-12 py-3 rounded-full border-2 border-beige/50 focus:border-green focus:outline-none focus:ring-2 focus:ring-green/30 text-charcoal bg-white"
              />
              {searchTerm && (
                <button onClick={clearSearch} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-charcoal/40 hover:text-gold transition">
                  <FiX size={20} />
                </button>
              )}
            </div>
            <div className="flex justify-center gap-3 flex-wrap">
              {(['all', 'upcoming', 'past'] as const).map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleFilterChange(opt)}
                  className={`px-5 py-1.5 rounded-full text-sm font-medium transition ${
                    filter === opt
                      ? 'bg-green text-white'
                      : 'bg-white border border-beige/50 text-charcoal hover:bg-beige/20'
                  }`}
                >
                  {opt === 'all' ? 'All events' : opt === 'upcoming' ? 'Upcoming' : 'Past'}
                </button>
              ))}
            </div>
            <p className="text-xs text-charcoal/50 mt-3 text-center">
              {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>
      </div>

      {/* Events grid */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          {paginatedEvents.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-charcoal/60 text-lg">No events match your search. Try different keywords or filters.</p>
              <button onClick={() => { clearSearch(); handleFilterChange('all'); }} className="mt-4 text-gold underline hover:no-underline">
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginatedEvents.map((event) => (
                  <article key={event.slug} className="bg-white rounded-2xl shadow-md overflow-hidden border border-beige/40 hover:shadow-xl transition-all duration-300 flex flex-col">
                    <Link href={`/events/${event.slug}`} className="block relative h-56 overflow-hidden">
                      <Image src={event.image} alt={event.title} fill className="object-cover transition-transform duration-500 hover:scale-105" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
                    </Link>
                    <div className="p-5 flex-1 flex flex-col">
                      {/* Top row: status badge + date + category */}
                      <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
                        {event.status && (
                          <span className={`px-2 py-0.5 rounded-full font-semibold ${statusColors[event.status]}`}>
                            <FiAlertCircle size={10} className="inline mr-1" />
                            {event.status.replace('-', ' ').toUpperCase()}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-gold-dark"><FiCalendar size={12} /> {formatDate(event.date)}</span>
                        <span className="inline-flex items-center gap-1 bg-beige/30 px-2 py-0.5 rounded-full"><FiTag size={12} /> {event.category}</span>
                      </div>

                      <h2 className="text-xl font-serif font-bold text-deep-green mb-1 leading-tight">
                        <Link href={`/events/${event.slug}`} className="hover:text-gold transition">{event.title}</Link>
                      </h2>

                      {/* Location + Price row */}
                      <div className="flex flex-wrap justify-between items-center mb-2">
                        <p className="text-xs text-charcoal/60 flex items-center gap-1"><FiMapPin size={12} /> {event.location}</p>
                        <p className="text-xs text-gold font-medium flex items-center gap-1"><FiDollarSign size={12} /> {event.price}</p>
                      </div>

                      {/* Map link (if exists) */}
                      {event.mapLink && (
                        <a href={event.mapLink} target="_blank" rel="noopener noreferrer" className="text-xs text-gold hover:underline inline-flex items-center gap-1 mb-2">
                          Get directions <FiExternalLink size={10} />
                        </a>
                      )}

                      <p className="text-charcoal/70 text-sm mb-4 flex-1">{event.excerpt}</p>

                      {/* Action buttons row */}
                      <div className="flex flex-wrap gap-3 mt-auto">
                        <Link href={`/events/${event.slug}`} className="inline-flex items-center gap-1 text-gold font-semibold text-sm hover:gap-2 transition-all">
                          Learn more <FiArrowRight size={14} />
                        </Link>
                        {event.registrationUrl && (
                          <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer" className="text-xs bg-green text-white px-3 py-1 rounded-full hover:bg-green/90 transition">
                            Register
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-3 mt-12 flex-wrap">
                  <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} className="px-5 py-2 rounded-full border border-beige/50 text-charcoal/80 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-beige/30 transition font-medium">Previous</button>
                  <div className="flex gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button key={page} onClick={() => goToPage(page)} className={`w-10 h-10 rounded-full font-semibold transition ${page === currentPage ? 'bg-green text-white shadow-md' : 'bg-white text-charcoal hover:bg-beige/50 border border-beige/30'}`}>{page}</button>
                    ))}
                  </div>
                  <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} className="px-5 py-2 rounded-full border border-beige/50 text-charcoal/80 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-beige/30 transition font-medium">Next</button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-beige/20">
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-green mb-4">Never miss an event</h2>
            <p className="text-charcoal/70 text-lg mb-8 max-w-xl mx-auto">Subscribe to our newsletter to receive event announcements and museum news.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input type="email" placeholder="Your email address" className="flex-1 px-6 py-3 rounded-full border-2 border-green bg-white/90 focus:outline-none focus:ring-2 focus:ring-green/50 text-charcoal placeholder-charcoal/50" />
              <button className="bg-green text-white px-8 py-3 rounded-full font-semibold hover:bg-green/90 transition shadow-md hover:scale-[1.02]">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}