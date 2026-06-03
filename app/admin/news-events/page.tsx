'use client';

import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiCalendar, FiFileText, FiX } from 'react-icons/fi';
import { newsItems as initialNews, type NewsItem } from '@/app/news/data';
import { events as initialEvents, type EventItem } from '@/app/events/data';

type Tab = 'news' | 'events';

export default function NewsEventsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('news');
  const [news, setNews] = useState<NewsItem[]>(initialNews);
  const [events, setEvents] = useState<EventItem[]>(initialEvents);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<NewsItem | EventItem | null>(null);

  // News form state
  const [newsForm, setNewsForm] = useState<Partial<NewsItem>>({
    slug: '',
    title: '',
    date: '',
    excerpt: '',
    content: '',
    image: '',
    category: '',
  });

  // Events form state
  const [eventForm, setEventForm] = useState<Partial<EventItem>>({
    slug: '',
    title: '',
    date: '',
    endDate: '',
    location: '',
    mapLink: '',
    excerpt: '',
    description: '',
    image: '',
    category: '',
    isUpcoming: true,
    price: '',
    registrationUrl: '',
    ageSuitability: 'All ages',
    status: 'upcoming',
  });

  const handleAdd = () => {
    setEditingItem(null);
    if (activeTab === 'news') {
      setNewsForm({ slug: '', title: '', date: '', excerpt: '', content: '', image: '', category: '' });
    } else {
      setEventForm({
        slug: '', title: '', date: '', endDate: '', location: '', mapLink: '', excerpt: '', description: '',
        image: '', category: '', isUpcoming: true, price: '', registrationUrl: '', ageSuitability: 'All ages', status: 'upcoming',
      });
    }
    setShowModal(true);
  };

  const handleEdit = (item: NewsItem | EventItem) => {
    setEditingItem(item);
    if (activeTab === 'news') {
      setNewsForm(item as NewsItem);
    } else {
      setEventForm(item as EventItem);
    }
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete permanently?')) {
      if (activeTab === 'news') {
        setNews(news.filter(n => n.slug !== id));
      } else {
        setEvents(events.filter(e => e.slug !== id));
      }
    }
  };

  const handleSave = () => {
    if (activeTab === 'news') {
      const newItem = newsForm as NewsItem;
      if (editingItem) {
        setNews(news.map(n => n.slug === editingItem.slug ? newItem : n));
      } else {
        newItem.slug = newItem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        setNews([newItem, ...news]);
      }
    } else {
      const newItem = eventForm as EventItem;
      if (editingItem) {
        setEvents(events.map(e => e.slug === editingItem.slug ? newItem : e));
      } else {
        newItem.slug = newItem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        setEvents([newItem, ...events]);
      }
    }
    setShowModal(false);
  };

  const handleNewsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setNewsForm({ ...newsForm, [e.target.name]: e.target.value });
  };

  const handleEventChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setEventForm({ ...eventForm, [e.target.name]: value });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">News & Events</h1>
          <p className="text-gray-600 text-sm mt-1">Manage articles, announcements, and museum events.</p>
        </div>
        <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
          <FiPlus size={18} /> Add {activeTab === 'news' ? 'News' : 'Event'}
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          <button
            onClick={() => setActiveTab('news')}
            className={`pb-3 px-1 text-sm font-medium transition-colors ${activeTab === 'news' ? 'border-b-2 border-[var(--color-green)] text-[var(--color-green)]' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <FiFileText className="inline mr-2" /> News Articles ({news.length})
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`pb-3 px-1 text-sm font-medium transition-colors ${activeTab === 'events' ? 'border-b-2 border-[var(--color-green)] text-[var(--color-green)]' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <FiCalendar className="inline mr-2" /> Events ({events.length})
          </button>
        </nav>
      </div>

      {/* News Table */}
      {activeTab === 'news' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Category</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {news.map((item) => (
                  <tr key={item.slug} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{item.title}</td>
                    <td className="px-6 py-4 hidden md:table-cell text-gray-500">{item.date}</td>
                    <td className="px-6 py-4 hidden lg:table-cell text-gray-500">{item.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => handleEdit(item)} className="text-gray-500 hover:text-blue-600"><FiEdit2 size={18} /></button>
                        <button onClick={() => handleDelete(item.slug)} className="text-gray-500 hover:text-red-600"><FiTrash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {news.length === 0 && <div className="text-center py-12 text-gray-500">No news articles.</div>}
        </div>
      )}

      {/* Events Table */}
      {activeTab === 'events' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Location</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {events.map((item) => (
                  <tr key={item.slug} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{item.title}</td>
                    <td className="px-6 py-4 hidden md:table-cell text-gray-500">{item.date}</td>
                    <td className="px-6 py-4 hidden lg:table-cell text-gray-500">{item.location}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => handleEdit(item)} className="text-gray-500 hover:text-blue-600"><FiEdit2 size={18} /></button>
                        <button onClick={() => handleDelete(item.slug)} className="text-gray-500 hover:text-red-600"><FiTrash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {events.length === 0 && <div className="text-center py-12 text-gray-500">No events.</div>}
        </div>
      )}

      {/* Modal for Add/Edit */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-serif font-bold">{editingItem ? 'Edit' : 'Add'} {activeTab === 'news' ? 'News' : 'Event'}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700"><FiX size={24} /></button>
            </div>

            {activeTab === 'news' ? (
              <div className="space-y-4">
                <input name="title" value={newsForm.title} onChange={handleNewsChange} placeholder="Title" className="input w-full" required />
                <input name="date" type="date" value={newsForm.date} onChange={handleNewsChange} className="input w-full" />
                <input name="category" value={newsForm.category} onChange={handleNewsChange} placeholder="Category (e.g., Exhibitions, Events, News)" className="input w-full" />
                <input name="image" value={newsForm.image} onChange={handleNewsChange} placeholder="Image URL" className="input w-full" />
                <textarea name="excerpt" rows={2} value={newsForm.excerpt} onChange={handleNewsChange} placeholder="Short excerpt" className="input w-full" />
                <textarea name="content" rows={6} value={newsForm.content} onChange={handleNewsChange} placeholder="Full article content (HTML or plain text)" className="input w-full" />
              </div>
            ) : (
              <div className="space-y-4">
                <input name="title" value={eventForm.title} onChange={handleEventChange} placeholder="Event title" className="input w-full" required />
                <div className="grid grid-cols-2 gap-4">
                  <input name="date" type="date" value={eventForm.date} onChange={handleEventChange} className="input" />
                  <input name="endDate" type="date" value={eventForm.endDate || ''} onChange={handleEventChange} placeholder="End date (optional)" className="input" />
                </div>
                <input name="location" value={eventForm.location} onChange={handleEventChange} placeholder="Location" className="input w-full" />
                <input name="mapLink" value={eventForm.mapLink || ''} onChange={handleEventChange} placeholder="Google Maps URL (optional)" className="input w-full" />
                <input name="category" value={eventForm.category} onChange={handleEventChange} placeholder="Category (e.g., Exhibition, Workshop, Family)" className="input w-full" />
                <input name="price" value={eventForm.price} onChange={handleEventChange} placeholder="Price (e.g., Free, $5, Members: Free)" className="input w-full" />
                <input name="registrationUrl" value={eventForm.registrationUrl || ''} onChange={handleEventChange} placeholder="Registration URL (optional)" className="input w-full" />
                <input name="ageSuitability" value={eventForm.ageSuitability} onChange={handleEventChange} placeholder="Age suitability" className="input w-full" />
                <select name="status" value={eventForm.status} onChange={handleEventChange} className="input">
                  <option value="upcoming">Upcoming</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="sold out">Sold out</option>
                  <option value="free">Free</option>
                  <option value="registration required">Registration required</option>
                </select>
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="isUpcoming" checked={eventForm.isUpcoming} onChange={handleEventChange} />
                  <span className="text-sm">Upcoming (feature on homepage)</span>
                </label>
                <input name="image" value={eventForm.image} onChange={handleEventChange} placeholder="Image URL" className="input w-full" />
                <textarea name="excerpt" rows={2} value={eventForm.excerpt} onChange={handleEventChange} placeholder="Short excerpt" className="input w-full" />
                <textarea name="description" rows={6} value={eventForm.description} onChange={handleEventChange} placeholder="Full description" className="input w-full" />
              </div>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-md">Cancel</button>
              <button onClick={handleSave} className="btn-primary">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}