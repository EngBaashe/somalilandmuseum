'use client';

import { FiPackage, FiCalendar, FiCamera, FiUsers, FiBookOpen, FiMic, FiPlus, FiTrendingUp } from 'react-icons/fi';
import StatCard from './components/StatCard';
import SectionCard from './components/SectionCard';
import ActivityItem from './components/ActivityItem';
import { artifacts } from '@/app/collections/data';
import { newsItems } from '@/app/news/data';
import { events } from '@/app/events/data';
import { oralHistoryRecordings } from '@/app/collections/data';
import { publications } from '@/app/collections/data';

export default function AdminDashboard() {
  // Real counts from your existing data
  const totalArtifacts = artifacts.length;
  const totalNews = newsItems.length;
  const upcomingEvents = events.filter(e => e.isUpcoming).length;
  const totalOralHistory = oralHistoryRecordings.length;
  const totalPublications = publications.length;

  const stats = [
    {
      title: 'Total Artifacts',
      value: totalArtifacts,
      icon: <FiPackage />,
      trend: { value: 12, isPositive: true }
    },
    {
      title: 'News Articles',
      value: totalNews,
      icon: <FiCalendar />,
      trend: { value: 5, isPositive: true }
    },
    {
      title: 'Upcoming Events',
      value: upcomingEvents,
      icon: <FiCalendar />,
      trend: { value: 2, isPositive: false }
    },
    {
      title: 'Oral History',
      value: totalOralHistory,
      icon: <FiMic />,
    },
    {
      title: 'Publications',
      value: totalPublications,
      icon: <FiBookOpen />,
    },
    {
      title: 'Virtual Tours',
      value: '4',
      icon: <FiCamera />,
    },
  ];

  const sections = [
    {
      title: 'Artifacts Management',
      description: 'Add, edit, and organize museum artifacts (Archaeology, Manuscripts, Photos, etc.)',
      href: '/admin/collections/artifacts',
      icon: <FiPackage />,
    },
    {
      title: 'News & Events',
      description: 'Create and publish news articles, manage events calendar',
      href: '/admin/news',
      icon: <FiCalendar />,
    },
    {
      title: 'Oral History',
      description: 'Upload audio recordings and transcripts, manage interviews',
      href: '/admin/collections/oral-history',
      icon: <FiMic />,
    },
    {
      title: 'Publications (Library)',
      description: 'Manage books, research papers, and PDF catalogs',
      href: '/admin/collections/library',
      icon: <FiBookOpen />,
    },
    {
      title: 'Media Library',
      description: 'Central storage for all images, PDFs, and audio files',
      href: '/admin/media',
      icon: <FiCamera />,
    },
    {
      title: 'Virtual Tours',
      description: 'Manage 360° interactive museum experiences',
      href: '/admin/virtual-tour',
      icon: <FiCamera />,
    },
  ];

  // Recent activity – create from real data (latest news, events, artifacts)
  const recentActivity = [
    { title: `New artifact: ${artifacts[0]?.nameEn || 'Ancient Coin'} added`, timestamp: '2 days ago', type: 'green' as const },
    { title: `News published: "${newsItems[0]?.title || 'Rock Art Exhibition'}"`, timestamp: 'Yesterday', type: 'gold' as const },
    { title: `Upcoming event: ${events.find(e => e.isUpcoming)?.title || 'Museum Day'}`, timestamp: '3 days ago', type: 'red' as const },
    { title: `Oral history: "${oralHistoryRecordings[0]?.topic}" recorded`, timestamp: '5 days ago', type: 'green' as const },
  ];

  return (
    <div className="space-y-6">
      {/* Header with live counts */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 text-sm md:text-base mt-1">
            Overview of museum collections, content, and activity.
          </p>
        </div>
        <button className="btn-primary flex items-center justify-center gap-2 text-sm md:text-base py-2 px-4 shadow-sm hover:shadow-md transition-all">
          <FiPlus size={18} />
          <span>Quick Add</span>
        </button>
      </div>

      {/* Stats grid – responsive, up to 3 or 4 per row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, idx) => (
          <StatCard
            key={idx}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
          />
        ))}
      </div>

      {/* Quick Management Sections */}
      <div className="mt-8">
        <h2 className="text-xl md:text-2xl font-serif font-semibold text-gray-900 mb-4">
          Content Management
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {sections.map((section) => (
            <SectionCard
              key={section.title}
              title={section.title}
              description={section.description}
              href={section.href}
              icon={section.icon}
            />
          ))}
        </div>
      </div>

      {/* Recent Activity & System Health */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
          <h2 className="text-xl font-serif font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((activity, idx) => (
              <ActivityItem key={idx} {...activity} />
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100">
            <button className="text-sm text-[var(--color-green)] hover:underline flex items-center gap-1">
              <FiTrendingUp size={14} /> View full audit log
            </button>
          </div>
        </div>

        {/* Quick stats / tips */}
        <div className="bg-gradient-to-br from-green-50 to-white rounded-lg shadow-sm p-4 md:p-6 border border-green-100">
          <h2 className="text-xl font-serif font-semibold text-gray-900 mb-3">System Status</h2>
          <div className="space-y-2 text-sm">
            <p className="flex justify-between"><span>Last backup:</span><span className="font-medium">Today, 02:00 AM</span></p>
            <p className="flex justify-between"><span>Storage used:</span><span className="font-medium">2.4 GB / 10 GB</span></p>
            <p className="flex justify-between"><span>Pending reviews:</span><span className="font-medium text-amber-600">3 artifacts</span></p>
            <p className="flex justify-between"><span>Draft news:</span><span className="font-medium text-amber-600">2 items</span></p>
          </div>
          <div className="mt-4 pt-3 border-t border-green-100">
            <button className="text-sm text-green-700 hover:text-green-800">Run maintenance →</button>
          </div>
        </div>
      </div>
    </div>
  );
}