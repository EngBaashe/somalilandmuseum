// app/news/page.tsx
import { Metadata } from 'next';
import { newsItems } from './data';
import NewsClient from './NewsClient';

export const metadata: Metadata = {
  title: 'News & Stories | Somaliland National Museum',
  description:
    'Stay updated with the latest news, exhibitions, and events at the Somaliland National Museum.',
};

export default function NewsPage() {
  return <NewsClient initialNewsItems={newsItems} />;
}