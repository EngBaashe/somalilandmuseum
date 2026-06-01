'use client';

import Image from 'next/image';
import Link from 'next/link';
import { 
  FiCalendar, FiMapPin, FiArrowLeft, FiTag, 
  FiShare2, FiFacebook, FiTwitter, FiMail,
  FiBookOpen, FiChevronRight, FiDollarSign, FiUsers,
  FiExternalLink, FiAlertCircle
} from 'react-icons/fi';
import { generateGoogleCalendarUrl, generateIcalFile } from '../calendarHelper';

type Event = {
  slug: string;
  title: string;
  date: string;
  endDate?: string;
  location: string;
  mapLink?: string;
  excerpt: string;
  description: string;
  image: string;
  category: string;
  isUpcoming: boolean;
  price: string;
  registrationUrl?: string;
  ageSuitability: string;
  status: string;
};

const statusColors: Record<string, string> = {
  upcoming: 'bg-blue-100 text-blue-800',
  ongoing: 'bg-green-100 text-green-800',
  'sold out': 'bg-red-100 text-red-800',
  free: 'bg-green-100 text-green-800',
  'registration required': 'bg-orange-100 text-orange-800',
};

export default function EventDetailClient({ event }: { event: Event }) {
  const formatDateRange = () => {
    const start = new Date(event.date);
    if (event.endDate) {
      const end = new Date(event.endDate);
      return `${start.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} – ${end.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`;
    }
    return start.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const shareUrl = `https://somalilandmuseum.org/events/${event.slug}`;
  const shareText = encodeURIComponent(event.title);
  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`,
    email: `mailto:?subject=${shareText}&body=${shareUrl}`,
  };

  const googleCalendarUrl = generateGoogleCalendarUrl({
    title: event.title,
    date: event.date,
    endDate: event.endDate,
    description: event.description,
    location: event.location,
  });
  const icalData = generateIcalFile({
    title: event.title,
    date: event.date,
    endDate: event.endDate,
    description: event.description,
    location: event.location,
  });

  const handleDownloadIcal = () => {
    const blob = new Blob([icalData], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.slug}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const relatedEvents = [] as Event[]; // You can compute related events here if needed

  return (
    <div className="bg-white text-charcoal">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[450px] overflow-hidden">
        <Image src={event.image} alt={event.title} fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-green/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container-custom pb-12 text-white">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 text-sm mb-4">
              {event.status && (
                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${statusColors[event.status]}`}>
                  <FiAlertCircle size={12} /> {event.status.replace('-', ' ').toUpperCase()}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full"><FiCalendar size={14} /> {formatDateRange()}</span>
              <span className="inline-flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full"><FiMapPin size={14} /> {event.location}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold leading-tight drop-shadow-lg">{event.title}</h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="container-custom max-w-4xl mx-auto">
          {/* Quick info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-beige/20 rounded-xl p-4 flex items-start gap-3">
              <FiDollarSign className="text-gold text-xl mt-0.5" />
              <div>
                <p className="text-xs text-charcoal/50 uppercase">Price</p>
                <p className="font-semibold text-deep-green">{event.price}</p>
              </div>
            </div>
            <div className="bg-beige/20 rounded-xl p-4 flex items-start gap-3">
              <FiUsers className="text-gold text-xl mt-0.5" />
              <div>
                <p className="text-xs text-charcoal/50 uppercase">Audience</p>
                <p className="font-semibold text-deep-green">{event.ageSuitability}</p>
              </div>
            </div>
            <div className="bg-beige/20 rounded-xl p-4 flex items-start gap-3">
              <FiMapPin className="text-gold text-xl mt-0.5" />
              <div>
                <p className="text-xs text-charcoal/50 uppercase">Location</p>
                <p className="font-semibold text-deep-green">{event.location}</p>
                {event.mapLink && (
                  <a href={event.mapLink} target="_blank" rel="noopener noreferrer" className="text-xs text-gold hover:underline inline-flex items-center gap-1 mt-1">
                    Get directions <FiExternalLink size={10} />
                  </a>
                )}
              </div>
            </div>
            <div className="bg-beige/20 rounded-xl p-4 flex items-start gap-3">
              <FiCalendar className="text-gold text-xl mt-0.5" />
              <div>
                <p className="text-xs text-charcoal/50 uppercase">Add to calendar</p>
                <div className="flex gap-2 mt-1">
                  <a href={googleCalendarUrl} target="_blank" rel="noopener noreferrer" className="text-xs bg-white/50 px-2 py-1 rounded hover:bg-gold/20 transition">Google</a>
                  <button onClick={handleDownloadIcal} className="text-xs bg-white/50 px-2 py-1 rounded hover:bg-gold/20 transition">iCal</button>
                </div>
              </div>
            </div>
          </div>

          {/* Registration button */}
          {event.registrationUrl && (
            <div className="mb-8">
              <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green text-white px-6 py-3 rounded-full font-semibold hover:bg-green/90 transition shadow-md">
                Register / Book tickets <FiExternalLink size={16} />
              </a>
            </div>
          )}

          {/* Excerpt */}
          <div className="text-lg md:text-xl text-deep-green font-serif italic border-l-4 border-gold pl-5 mb-8">{event.excerpt}</div>
          <div className="h-px bg-gradient-to-r from-transparent via-beige to-transparent my-8" />

          {/* Description */}
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-deep-green">
            {event.description.split('\n\n').map((para, idx) => (
              <p key={idx} className="mb-5 leading-relaxed text-charcoal/80">{para}</p>
            ))}
          </div>

          {/* Share */}
          <div className="mt-12 pt-8 border-t border-beige/40 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-charcoal/60"><FiShare2 className="text-gold" size={18} /><span className="text-sm font-medium">Share this event:</span></div>
            <div className="flex gap-3">
              <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[#1877f2]/10 text-[#1877f2] hover:bg-[#1877f2] hover:text-white transition"><FiFacebook size={20} /></a>
              <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[#1da1f2]/10 text-[#1da1f2] hover:bg-[#1da1f2] hover:text-white transition"><FiTwitter size={20} /></a>
              <a href={shareLinks.email} className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-700 hover:text-white transition"><FiMail size={20} /></a>
            </div>
          </div>

          {/* Back */}
          <div className="mt-8 text-center">
            <Link href="/events" className="inline-flex items-center gap-2 text-deep-green border border-deep-green/30 px-5 py-2 rounded-full hover:bg-deep-green hover:text-white transition"><FiArrowLeft size={16} /> Back to all events</Link>
          </div>
        </div>
      </section>

      {/* Related events (optional) – you can pass related events as prop) */}
      {relatedEvents.length > 0 && (
        <section className="py-12 bg-beige/20">
          <div className="container-custom max-w-5xl mx-auto">
            <div className="text-center mb-8"><h2 className="text-2xl md:text-3xl font-serif font-bold text-deep-green">You might also like</h2><div className="w-16 h-0.5 bg-gold mx-auto mt-2 mb-4" /></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedEvents.map((related) => (
                <Link key={related.slug} href={`/events/${related.slug}`} className="group bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition">
                  <div className="relative h-40 overflow-hidden"><Image src={related.image} alt={related.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" /></div>
                  <div className="p-4"><p className="text-xs text-gold-dark mb-1">{new Date(related.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p><h3 className="font-serif font-bold text-deep-green text-md leading-tight line-clamp-2">{related.title}</h3><div className="mt-2 flex items-center text-gold text-sm font-medium">Learn more <FiChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition" /></div></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Stay Informed CTA */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-beige/30">
        <div className="absolute inset-0 z-0"><Image src="https://upload.wikimedia.org/wikipedia/commons/4/4d/Flag_of_Somaliland.svg" alt="" fill className="object-cover opacity-10" /></div>
        <div className="container-custom relative z-10"><div className="max-w-3xl mx-auto text-center"><FiBookOpen className="text-4xl text-gold mx-auto mb-4" /><h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-green mb-4">Stay informed</h2><p className="text-charcoal/70 text-lg mb-8 max-w-xl mx-auto">Subscribe to our newsletter to receive event announcements and museum news.</p><div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto"><input type="email" placeholder="Your email address" className="flex-1 px-6 py-3 rounded-full border-2 border-green bg-white/90 focus:outline-none focus:ring-2 focus:ring-green/50 text-charcoal" /><button className="bg-green text-white px-8 py-3 rounded-full font-semibold hover:bg-green/90 transition shadow-md">Subscribe</button></div></div></div>
      </section>
    </div>
  );
}