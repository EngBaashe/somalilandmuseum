'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { newsItems, NewsItem } from './data';
import { FiCalendar, FiArrowRight, FiTag, FiSearch, FiX } from 'react-icons/fi';

const ITEMS_PER_PAGE = 6;

export default function NewsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialSearch = searchParams.get('search') || '';
  const initialPage = parseInt(searchParams.get('page') || '1', 10);

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [currentPage, setCurrentPage] = useState(initialPage);

  // Filter news
  const filteredNews = newsItems.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item.title.toLowerCase().includes(term) ||
      item.excerpt.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term) ||
      item.content.toLowerCase().includes(term)
    );
  });

  const totalPages = Math.ceil(filteredNews.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedNews = filteredNews.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Update URL
  const updateUrl = useCallback(
    (search: string, page: number) => {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (page > 1) params.set('page', page.toString());
      const query = params.toString();
      router.push(`${pathname}${query ? `?${query}` : ''}`, { scroll: false });
    },
    [pathname, router]
  );

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
    updateUrl(value, 1);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setCurrentPage(1);
    updateUrl('', 1);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    updateUrl(searchTerm, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const search = searchParams.get('search') || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    setSearchTerm(search);
    setCurrentPage(page);
  }, [searchParams]);

  return (
    <div className="bg-white text-charcoal">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-deep-green to-green text-white py-16 md:py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4">
            News & Events
          </h1>
          <div className="w-20 h-1 bg-gold mx-auto mb-5" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-beige/90">
            Discover the latest stories, exhibitions, and happenings at the museum.
          </p>
        </div>
      </section>

      {/* Sticky Search Bar */}
      <div className="sticky top-[70px] z-40 bg-white/95 backdrop-blur-sm border-b border-beige/30 shadow-sm">
        <div className="container-custom py-5">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-charcoal/40" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search news by title, category, or keyword..."
                className="w-full pl-12 pr-12 py-3 rounded-full border-2 border-beige/50 focus:border-green focus:outline-none focus:ring-2 focus:ring-green/30 text-charcoal bg-white"
              />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-charcoal/40 hover:text-gold transition"
                  aria-label="Clear search"
                >
                  <FiX size={20} />
                </button>
              )}
            </div>
            <p className="text-xs text-charcoal/50 mt-2 text-center">
              {filteredNews.length} article{filteredNews.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>
      </div>

      {/* News Grid */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          {paginatedNews.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-charcoal/60 text-lg">No articles match your search. Try different keywords.</p>
              <button
                onClick={clearSearch}
                className="mt-4 text-gold underline hover:no-underline"
              >
                Clear search
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginatedNews.map((item) => (
                  <article
                    key={item.slug}
                    className="bg-white rounded-2xl shadow-md overflow-hidden border border-beige/40 hover:shadow-xl transition-all duration-300 flex flex-col"
                  >
                    <Link href={`/news/${item.slug}`} className="block relative h-56 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </Link>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gold-dark mb-3">
                        <span className="inline-flex items-center gap-1">
                          <FiCalendar size={12} /> {item.date}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-beige/30 px-2 py-0.5 rounded-full">
                          <FiTag size={12} /> {item.category}
                        </span>
                      </div>
                      <h2 className="text-xl font-serif font-bold text-deep-green mb-2 leading-tight">
                        <Link href={`/news/${item.slug}`} className="hover:text-gold transition">
                          {item.title}
                        </Link>
                      </h2>
                      <p className="text-charcoal/70 text-sm mb-4 flex-1">{item.excerpt}</p>
                      <Link
                        href={`/news/${item.slug}`}
                        className="inline-flex items-center gap-1 text-gold font-semibold text-sm hover:gap-2 transition-all"
                      >
                        Read more <FiArrowRight size={14} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination - Always visible when totalPages > 1 */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-3 mt-12 flex-wrap">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-5 py-2 rounded-full border border-beige/50 text-charcoal/80 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-beige/30 transition font-medium"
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
                            ? 'bg-green text-white shadow-md'
                            : 'bg-white text-charcoal hover:bg-beige/50 border border-beige/30'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-5 py-2 rounded-full border border-beige/50 text-charcoal/80 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-beige/30 transition font-medium"
                  >
                    Next
                  </button>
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
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-green mb-4">
              Stay informed
            </h2>
            <p className="text-charcoal/70 text-lg mb-8 max-w-xl mx-auto">
              Subscribe to our newsletter to receive the latest news and exhibition
              updates directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-3 rounded-full border-2 border-green bg-white/90 focus:outline-none focus:ring-2 focus:ring-green/50 text-charcoal placeholder-charcoal/50"
                aria-label="Email address"
              />
              <button className="bg-green text-white px-8 py-3 rounded-full font-semibold hover:bg-green/90 transition shadow-md hover:scale-[1.02]">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}