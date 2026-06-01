import { Metadata } from 'next';
import EventsClient from './EventsClient';

export const metadata: Metadata = {
  title: 'Events | Somaliland National Museum',
  description: 'Discover upcoming and past events at the Somaliland National Museum – exhibitions, lectures, workshops, and cultural celebrations.',
};

export default function EventsPage() {
  return <EventsClient />;
}