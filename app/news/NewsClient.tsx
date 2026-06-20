// app/news/NewsClient.tsx
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { NewsItem } from './data';
import { FiCalendar, FiArrowRight, FiTag, FiSearch, FiX, FiArrowLeft } from 'react-icons/fi';

const ITEMS_PER_PAGE = 6;

interface NewsClientProps {
  initialNewsItems: NewsItem[];
}

export default function NewsClient({ initialNewsItems }: NewsClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialSearch = searchParams.get('search') || '';
  const initialPage = parseInt(searchParams.get('page') || '1', 10);

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [headerHeight, setHeaderHeight] = useState(0);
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

  // Filter news – now using initialNewsItems prop
  const filteredNews = initialNewsItems.filter((item) => {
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

  // Sync with URL on back/forward
  useEffect(() => {
    const search = searchParams.get('search') || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    setSearchTerm(search);
    setCurrentPage(page);
  }, [searchParams]);

  return (
    <div className="bg-white text-charcoal">
      {/* Breadcrumb */}
      <div className="border-b border-green-100/60 bg-green-50/30">
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav className="flex flex-wrap items-center gap-1 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-green-700 hover:text-green-900 transition">
                Home
              </Link>
              <span className="text-green-300">/</span>
              <span className="text-green-800/80 font-medium" aria-current="page">
                News
              </span>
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
            News & Stories
          </h1>
          <div className="w-20 h-1 bg-amber-400 mx-auto mb-5" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-green-50/90 px-2">
            Discover the latest stories, exhibitions, and happenings at the museum.
          </p>
        </div>
      </section>

      {/* Sticky Search Bar */}
      <div
        ref={filterBarRef}
        className="sticky z-30 bg-white border-b border-green-100/60 shadow-sm"
        style={{ top: `${headerHeight}px` }}
      >
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-400" size={18} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search news by title, category, or keyword..."
                className="w-full pl-10 pr-10 py-2.5 rounded-full border border-green-200 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 bg-white text-base"
              />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-red-500 transition"
                  aria-label="Clear search"
                >
                  <FiX size={18} />
                </button>
              )}
            </div>
            <p className="text-sm text-green-600/70 mt-2 text-center">
              {filteredNews.length} article{filteredNews.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>
      </div>

      {/* News Grid */}
      <section className="py-12 md:py-16">
        <div className="container-custom px-4 sm:px-6">
          {paginatedNews.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-green-600/70">No articles match your search. Try different keywords.</p>
              <button
                onClick={clearSearch}
                className="mt-4 text-amber-600 underline font-medium hover:text-amber-800"
              >
                Clear search
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {paginatedNews.map((item) => (
                  <article
                    key={item.slug}
                    className="bg-white rounded-2xl shadow-sm border border-green-100/60 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group"
                  >
                    <Link href={`/news/${item.slug}`} className="block relative h-56 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </Link>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-green-700 mb-2">
                        <span className="inline-flex items-center gap-1">
                          <FiCalendar size={12} /> {item.date}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded-full">
                          <FiTag size={12} /> {item.category}
                        </span>
                      </div>
                      <h2 className="text-xl font-serif font-bold text-green-800 mb-2 leading-tight">
                        <Link href={`/news/${item.slug}`} className="hover:text-amber-600 transition">
                          {item.title}
                        </Link>
                      </h2>
                      <p className="text-green-700/70 text-sm mb-4 flex-1">{item.excerpt}</p>
                      <Link
                        href={`/news/${item.slug}`}
                        className="inline-flex items-center gap-1 text-amber-600 font-semibold text-sm hover:gap-2 transition-all"
                      >
                        Read more <FiArrowRight size={14} />
                      </Link>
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
    </div>
  );
}