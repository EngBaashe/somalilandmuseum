import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { newsItems } from '../data';
import { 
  FiCalendar, 
  FiArrowLeft, 
  FiTag, 
  FiClock, 
  FiShare2, 
  FiFacebook, 
  FiTwitter, 
  FiMail,
  FiChevronRight
} from 'react-icons/fi';

// Generate static paths for all news articles
export async function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

// Dynamic metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const news = newsItems.find((item) => item.slug === slug);
  if (!news) return { title: 'Not Found' };
  return {
    title: `${news.title} | Somaliland National Museum`,
    description: news.excerpt,
    openGraph: {
      title: news.title,
      description: news.excerpt,
      images: [news.image],
    },
  };
}

// Helper to estimate reading time (approx 200 words per minute)
const getReadingTime = (content: string) => {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min read`;
};

// Helper to format content paragraphs
const formatContent = (content: string) => {
  return content.split('\n\n').map((paragraph, idx) => (
    <p key={idx} className="mb-5 leading-relaxed text-green-800/80">
      {paragraph}
    </p>
  ));
};

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const news = newsItems.find((item) => item.slug === slug);
  const readingTime = news ? getReadingTime(news.content) : '';

  if (!news) {
    notFound();
  }

  // Get related articles (same category, exclude current, max 3)
  const relatedArticles = newsItems
    .filter((item) => item.slug !== news.slug && item.category === news.category)
    .slice(0, 3);

  // Share URLs
  const shareUrl = `https://somalilandmuseum.org/news/${news.slug}`;
  const shareText = encodeURIComponent(news.title);
  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`,
    email: `mailto:?subject=${shareText}&body=${shareUrl}`,
  };

  return (
    <div className="bg-white text-charcoal">
      {/* Breadcrumb - Home / News / [Article Title] */}
      <div className="border-b border-green-100/60 bg-green-50/30">
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav className="flex flex-wrap items-center gap-1 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-green-700 hover:text-green-900 transition">Home</Link>
              <span className="text-green-300">/</span>
              <Link href="/news" className="text-green-700 hover:text-green-900 transition">News</Link>
              <span className="text-green-300">/</span>
              <span className="text-green-800/80 font-medium truncate max-w-[150px]" aria-current="page">
                {news.title}
              </span>
            </nav>
            <Link
              href="/news"
              className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-900 transition shrink-0"
            >
              <FiArrowLeft size={14} /> Back to News
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section with Overlay */}
      <section className="relative h-[60vh] min-h-[450px] overflow-hidden">
        <Image
          src={news.image}
          alt={news.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container-custom pb-12 text-white px-4 sm:px-6">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 text-sm mb-4 text-green-50/90">
              <span className="inline-flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
                <FiCalendar size={14} /> {news.date}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
                <FiTag size={14} /> {news.category}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
                <FiClock size={14} /> {readingTime}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight drop-shadow-lg">
              {news.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="container-custom max-w-4xl mx-auto px-4 sm:px-6">
          {/* Excerpt */}
          <div className="text-lg md:text-xl text-green-800 font-serif italic border-l-4 border-amber-500 pl-5 mb-8">
            {news.excerpt}
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-green-200 to-transparent my-8" />

          {/* Full Content */}
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-green-800">
            {formatContent(news.content)}
          </div>

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t border-green-100/60 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-green-700/60">
              <FiShare2 className="text-amber-600" size={18} />
              <span className="text-sm font-medium">Share this story:</span>
            </div>
            <div className="flex gap-3">
              <a
                href={shareLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-[#1877f2]/10 text-[#1877f2] hover:bg-[#1877f2] hover:text-white transition"
                aria-label="Share on Facebook"
              >
                <FiFacebook size={20} />
              </a>
              <a
                href={shareLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-[#1da1f2]/10 text-[#1da1f2] hover:bg-[#1da1f2] hover:text-white transition"
                aria-label="Share on Twitter"
              >
                <FiTwitter size={20} />
              </a>
              <a
                href={shareLinks.email}
                className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-700 hover:text-white transition"
                aria-label="Share via Email"
              >
                <FiMail size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles Section */}
      {relatedArticles.length > 0 && (
        <section className="py-12 bg-green-50/30">
          <div className="container-custom max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-green-800">
                You might also like
              </h2>
              <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-2 mb-4" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/news/${article.slug}`}
                  className="group bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition border border-green-100/60"
                >
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-green-600/70 mb-1">{article.date}</p>
                    <h3 className="font-serif font-bold text-green-800 text-md leading-tight line-clamp-2">
                      {article.title}
                    </h3>
                    <div className="mt-2 flex items-center text-amber-600 text-sm font-medium">
                      Read more <FiChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}