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
  return <EventDetailClient event={event} />;
}