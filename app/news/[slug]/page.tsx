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
  FiChevronRight,
  FiBookOpen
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
    <p key={idx} className="mb-5 leading-relaxed text-charcoal/80">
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

  // Share URLs (replace with actual museum domain)
  const shareUrl = `https://somalilandmuseum.org/news/${news.slug}`;
  const shareText = encodeURIComponent(news.title);
  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`,
    email: `mailto:?subject=${shareText}&body=${shareUrl}`,
  };

  return (
    <div className="bg-white text-charcoal">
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
        <div className="absolute inset-0 bg-gradient-to-t from-deep-green/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container-custom pb-12 text-white">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 text-sm mb-4 text-beige/90">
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
        <div className="container-custom max-w-4xl mx-auto">
          {/* Excerpt */}
          <div className="text-lg md:text-xl text-deep-green font-serif italic border-l-4 border-gold pl-5 mb-8">
            {news.excerpt}
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-beige to-transparent my-8" />

          {/* Full Content */}
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-deep-green prose-a:text-gold prose-a:no-underline hover:prose-a:underline">
            {formatContent(news.content)}
          </div>

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t border-beige/40 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-charcoal/60">
              <FiShare2 className="text-gold" size={18} />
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

          {/* Back to News Link */}
          <div className="mt-8 text-center">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-deep-green border border-deep-green/30 px-5 py-2 rounded-full hover:bg-deep-green hover:text-white transition"
            >
              <FiArrowLeft size={16} /> All News & Events
            </Link>
          </div>
        </div>
      </section>

      {/* Related Articles Section */}
      {relatedArticles.length > 0 && (
        <section className="py-12 bg-beige/20">
          <div className="container-custom max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-deep-green">
                You might also like
              </h2>
              <div className="w-16 h-0.5 bg-gold mx-auto mt-2 mb-4" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/news/${article.slug}`}
                  className="group bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition"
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
                    <p className="text-xs text-gold-dark mb-1">{article.date}</p>
                    <h3 className="font-serif font-bold text-deep-green text-md leading-tight line-clamp-2">
                      {article.title}
                    </h3>
                    <div className="mt-2 flex items-center text-gold text-sm font-medium">
                      Read more <FiChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

   {/* Call to Action: Subscribe / Contact */}
<section className="relative py-16 md:py-20 overflow-hidden">
  {/* Somaliland Flag as subtle background */}
  <div className="absolute inset-0 z-0">
    <Image
      src="https://upload.wikimedia.org/wikipedia/commons/4/4d/Flag_of_Somaliland.svg"
      alt=""
      fill
      className="object-cover opacity-10"
      priority
    />
  </div>
  <div className="container-custom relative z-10">
    <div className="max-w-3xl mx-auto text-center">
      <FiBookOpen className="text-4xl text-gold mx-auto mb-4" />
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