// app/events/[slug]/EventDetailClient.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FiCalendar, FiMapPin, FiArrowLeft, FiTag,
  FiShare2, FiFacebook, FiTwitter, FiMail,
  FiBookOpen, FiChevronRight, FiDollarSign, FiUsers,
  FiExternalLink, FiAlertCircle
} from 'react-icons/fi';
import { generateGoogleCalendarUrl, generateIcalFile } from '../calendarHelper';
import BookingModal from '@/app/components/BookingModal';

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
  'registration required': 'bg-amber-100 text-amber-800',
};

interface EventDetailClientProps {
  event: Event;
  relatedEvents: Event[]; // new prop
}

export default function EventDetailClient({ event, relatedEvents }: EventDetailClientProps) {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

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

  return (
    <div className="bg-white text-charcoal">
      {/* Breadcrumb */}
      <div className="border-b border-green-100/60 bg-green-50/30">
        <div className="container-custom py-3 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav className="flex flex-wrap items-center gap-1 text-sm" aria-label="Breadcrumb">
              <Link href="/" className="text-green-700 hover:text-green-900 transition">Home</Link>
              <span className="text-green-300">/</span>
              <Link href="/events" className="text-green-700 hover:text-green-900 transition">Events</Link>
              <span className="text-green-300">/</span>
              <span className="text-green-800/80 font-medium truncate max-w-[150px]" aria-current="page">
                {event.title}
              </span>
            </nav>
            <Link
              href="/events"
              className="inline-flex items-center gap-1 text-sm text-green-700 hover:text-green-900 transition shrink-0"
            >
              <FiArrowLeft size={14} /> Back to Events
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[450px] overflow-hidden">
        <Image src={event.image} alt={event.title} fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container-custom pb-12 text-white px-4 sm:px-6">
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
        <div className="container-custom max-w-4xl mx-auto px-4 sm:px-6">
          {/* Quick info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-green-50/50 rounded-xl p-4 flex items-start gap-3 border border-green-100/60">
              <FiDollarSign className="text-amber-600 text-xl mt-0.5" />
              <div>
                <p className="text-xs text-green-700/50 uppercase">Price</p>
                <p className="font-semibold text-green-800">{event.price}</p>
              </div>
            </div>
            <div className="bg-green-50/50 rounded-xl p-4 flex items-start gap-3 border border-green-100/60">
              <FiUsers className="text-amber-600 text-xl mt-0.5" />
              <div>
                <p className="text-xs text-green-700/50 uppercase">Audience</p>
                <p className="font-semibold text-green-800">{event.ageSuitability}</p>
              </div>
            </div>
            <div className="bg-green-50/50 rounded-xl p-4 flex items-start gap-3 border border-green-100/60">
              <FiMapPin className="text-amber-600 text-xl mt-0.5" />
              <div>
                <p className="text-xs text-green-700/50 uppercase">Location</p>
                <p className="font-semibold text-green-800">{event.location}</p>
                {event.mapLink && (
                  <a href={event.mapLink} target="_blank" rel="noopener noreferrer" className="text-xs text-amber-600 hover:underline inline-flex items-center gap-1 mt-1">
                    Get directions <FiExternalLink size={10} />
                  </a>
                )}
              </div>
            </div>
            <div className="bg-green-50/50 rounded-xl p-4 flex items-start gap-3 border border-green-100/60">
              <FiCalendar className="text-amber-600 text-xl mt-0.5" />
              <div>
                <p className="text-xs text-green-700/50 uppercase">Add to calendar</p>
                <div className="flex gap-2 mt-1">
                  <a href={googleCalendarUrl} target="_blank" rel="noopener noreferrer" className="text-xs bg-white/50 px-2 py-1 rounded hover:bg-amber-100 transition">Google</a>
                  <button onClick={handleDownloadIcal} className="text-xs bg-white/50 px-2 py-1 rounded hover:bg-amber-100 transition">iCal</button>
                </div>
              </div>
            </div>
          </div>

          {/* Registration button – opens modal */}
          {event.registrationUrl && (
            <div className="mb-8">
              <button
                onClick={() => setIsBookingModalOpen(true)}
                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition shadow-md"
              >
                Register / Book tickets <FiExternalLink size={16} />
              </button>
            </div>
          )}

          {/* Excerpt */}
          <div className="text-lg md:text-xl text-green-800 font-serif italic border-l-4 border-amber-500 pl-5 mb-8">{event.excerpt}</div>
          <div className="h-px bg-gradient-to-r from-transparent via-green-200 to-transparent my-8" />

          {/* Description */}
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-green-800">
            {event.description.split('\n\n').map((para, idx) => (
              <p key={idx} className="mb-5 leading-relaxed text-green-800/80">{para}</p>
            ))}
          </div>

          {/* Share */}
          <div className="mt-12 pt-8 border-t border-green-100/60 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-green-700/60"><FiShare2 className="text-amber-600" size={18} /><span className="text-sm font-medium">Share this event:</span></div>
            <div className="flex gap-3">
              <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[#1877f2]/10 text-[#1877f2] hover:bg-[#1877f2] hover:text-white transition"><FiFacebook size={20} /></a>
              <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[#1da1f2]/10 text-[#1da1f2] hover:bg-[#1da1f2] hover:text-white transition"><FiTwitter size={20} /></a>
              <a href={shareLinks.email} className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-700 hover:text-white transition"><FiMail size={20} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* Related events – now using passed prop */}
      {relatedEvents.length > 0 && (
        <section className="py-12 bg-green-50/30">
          <div className="container-custom max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-green-800">You might also like</h2>
              <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-2 mb-4" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedEvents.map((related) => (
                <Link key={related.slug} href={`/events/${related.slug}`} className="group bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition border border-green-100/60">
                  <div className="relative h-40 overflow-hidden"><Image src={related.image} alt={related.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" /></div>
                  <div className="p-4">
                    <p className="text-xs text-green-600/70 mb-1">{new Date(related.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    <h3 className="font-serif font-bold text-green-800 text-md leading-tight line-clamp-2">{related.title}</h3>
                    <div className="mt-2 flex items-center text-amber-600 text-sm font-medium">Learn more <FiChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition" /></div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        mode="event"
        eventTitle={event.title}
      />
    </div>
  );
}