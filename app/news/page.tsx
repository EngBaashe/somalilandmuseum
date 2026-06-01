import { Metadata } from 'next';
import NewsClient from './NewsClient';

export const metadata: Metadata = {
  title: 'News & Events | Somaliland National Museum',
  description:
    'Stay updated with the latest news, exhibitions, and events at the Somaliland National Museum.',
};

export default function NewsPage() {
  return <NewsClient />;
}