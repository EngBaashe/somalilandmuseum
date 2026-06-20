// app/events/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { events } from '../data';
import EventDetailClient from './EventDetailClient';

// Generate static paths
export async function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

// Dynamic metadata
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) return { title: 'Event Not Found' };
  return {
    title: `${event.title} | Somaliland National Museum`,
    description: event.excerpt,
    openGraph: {
      title: event.title,
      description: event.excerpt,
      images: [event.image],
    },
  };
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) notFound();

  // Compute related events (same category, excluding current, max 3)
  const relatedEvents = events
    .filter((e) => e.slug !== slug && e.category === event.category)
    .slice(0, 3);

  return <EventDetailClient event={event} relatedEvents={relatedEvents} />;
}