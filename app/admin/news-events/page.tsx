'use client';

import { useState, useMemo } from 'react';
import {
  FiPlus, FiEdit2, FiTrash2, FiCalendar, FiFileText, FiX, FiSearch,
  FiChevronLeft, FiChevronRight, FiFilter, FiBookOpen
} from 'react-icons/fi';
import { newsItems as initialNews, type NewsItem } from '@/app/news/data';
import { events as initialEvents, type EventItem } from '@/app/events/data';

type Tab = 'news' | 'events';

export default function NewsEventsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('news');
  const [news, setNews] = useState<NewsItem[]>(initialNews);
  const [events, setEvents] = useState<EventItem[]>(initialEvents);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<NewsItem | EventItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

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

  // Filter items based on search term
  const filteredNews = useMemo(() => {
    if (!searchTerm) return news;
    const term = searchTerm.toLowerCase();
    return news.filter(item =>
      item.title.toLowerCase().includes(term) ||
      item.category?.toLowerCase().includes(term)
    );
  }, [news, searchTerm]);

  const filteredEvents = useMemo(() => {
    if (!searchTerm) return events;
    const term = searchTerm.toLowerCase();
    return events.filter(item =>
      item.title.toLowerCase().includes(term) ||
      item.location.toLowerCase().includes(term) ||
      item.category?.toLowerCase().includes(term)
    );
  }, [events, searchTerm]);

  const currentItems = activeTab === 'news' ? filteredNews : filteredEvents;
  const totalItems = currentItems.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedItems = currentItems.slice(startIndex, startIndex + itemsPerPage);

  const resetPagination = () => setCurrentPage(1);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    resetPagination();
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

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
      resetPagination();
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
    resetPagination();
  };

  const handleNewsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setNewsForm({ ...newsForm, [e.target.name]: e.target.value });
  };

  const handleEventChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setEventForm({ ...eventForm, [e.target.name]: value });
  };

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      upcoming: 'bg-green-100 text-green-800',
      ongoing: 'bg-blue-100 text-blue-800',
      'sold out': 'bg-red-100 text-red-800',
      free: 'bg-green-100 text-green-800',
      'registration required': 'bg-yellow-100 text-yellow-800',
    };
    return styles[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="relative bg-gradient-to-r from-green-50 to-white rounded-2xl p-6 md:p-8 border border-green-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-green-600 rounded-full" />
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">News & Events</h1>
            </div>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl">
              Manage articles, announcements, and museum events – keep visitors informed.
            </p>
          </div>
          <button
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition shadow-md hover:shadow-lg"
            style={{ backgroundColor: 'var(--color-green, #4A7C59)', color: 'white' }}
          >
            <FiPlus size={18} />
            <span>Add {activeTab === 'news' ? 'News' : 'Event'}</span>
          </button>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
          {activeTab === 'news' ? <FiBookOpen size={120} className="text-green-800" /> : <FiCalendar size={120} className="text-green-800" />}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          <button
            onClick={() => { setActiveTab('news'); resetPagination(); setSearchTerm(''); }}
            className={`pb-3 px-1 text-sm font-medium transition-colors flex items-center gap-2 ${
              activeTab === 'news'
                ? 'border-b-2 border-green-500 text-green-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <FiFileText size={16} />
            News Articles ({news.length})
          </button>
          <button
            onClick={() => { setActiveTab('events'); resetPagination(); setSearchTerm(''); }}
            className={`pb-3 px-1 text-sm font-medium transition-colors flex items-center gap-2 ${
              activeTab === 'events'
                ? 'border-b-2 border-green-500 text-green-700'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <FiCalendar size={16} />
            Events ({events.length})
          </button>
        </nav>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder={`Search ${activeTab === 'news' ? 'news titles or categories' : 'event titles or locations'}...`}
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
      </div>

      {/* Content Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          {activeTab === 'news' ? (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Category</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(paginatedItems as NewsItem[]).map((item) => (
                  <tr key={item.slug} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{item.title}</td>
                    <td className="px-6 py-4 hidden md:table-cell text-gray-500">{item.date}</td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">{item.category || 'Uncategorized'}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => handleEdit(item)} className="p-1 text-gray-500 hover:text-blue-600 transition" title="Edit">
                          <FiEdit2 size={18} />
                        </button>
                        <button onClick={() => handleDelete(item.slug)} className="p-1 text-gray-500 hover:text-red-600 transition" title="Delete">
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden xl:table-cell">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(paginatedItems as EventItem[]).map((item) => (
                  <tr key={item.slug} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{item.title}</td>
                    <td className="px-6 py-4 hidden md:table-cell text-gray-500">{item.date}</td>
                    <td className="px-6 py-4 hidden lg:table-cell text-gray-500">{item.location}</td>
                    <td className="px-6 py-4 hidden xl:table-cell">
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadge(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => handleEdit(item)} className="p-1 text-gray-500 hover:text-blue-600 transition" title="Edit">
                          <FiEdit2 size={18} />
                        </button>
                        <button onClick={() => handleDelete(item.slug)} className="p-1 text-gray-500 hover:text-red-600 transition" title="Delete">
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {totalItems === 0 && (
          <div className="text-center py-12 text-gray-500">
            No {activeTab === 'news' ? 'news articles' : 'events'} found.
            {searchTerm && ' Try adjusting your search.'}
          </div>
        )}

        {/* Pagination Controls */}
        {totalItems > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-6 py-4 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Show</span>
              <select
                value={itemsPerPage}
                onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                className="px-2 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span className="text-sm text-gray-600">entries</span>
            </div>

            <div className="text-sm text-gray-600">
              Showing {startItem} to {endItem} of {totalItems} results
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <FiChevronLeft size={16} />
              </button>
              <span className="text-sm text-gray-700">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <FiChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-serif font-bold text-gray-900">
                {editingItem ? 'Edit' : 'Add'} {activeTab === 'news' ? 'News Article' : 'Event'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                <FiX size={24} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {activeTab === 'news' ? (
                // News Form
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                    <input
                      name="title"
                      value={newsForm.title}
                      onChange={handleNewsChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                      <input
                        name="date"
                        type="date"
                        value={newsForm.date}
                        onChange={handleNewsChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                      <input
                        name="category"
                        value={newsForm.category}
                        onChange={handleNewsChange}
                        placeholder="e.g., Exhibitions, Events, News"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                    <input
                      name="image"
                      value={newsForm.image}
                      onChange={handleNewsChange}
                      placeholder="https://example.com/image.jpg"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt (short summary)</label>
                    <textarea
                      name="excerpt"
                      rows={2}
                      value={newsForm.excerpt}
                      onChange={handleNewsChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Content</label>
                    <textarea
                      name="content"
                      rows={8}
                      value={newsForm.content}
                      onChange={handleNewsChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </>
              ) : (
                // Events Form
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Title *</label>
                    <input
                      name="title"
                      value={eventForm.title}
                      onChange={handleEventChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                      <input
                        name="date"
                        type="date"
                        value={eventForm.date}
                        onChange={handleEventChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">End Date (optional)</label>
                      <input
                        name="endDate"
                        type="date"
                        value={eventForm.endDate || ''}
                        onChange={handleEventChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                      name="location"
                      value={eventForm.location}
                      onChange={handleEventChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Google Maps Link (optional)</label>
                    <input
                      name="mapLink"
                      value={eventForm.mapLink || ''}
                      onChange={handleEventChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                      <input
                        name="category"
                        value={eventForm.category}
                        onChange={handleEventChange}
                        placeholder="e.g., Exhibition, Workshop, Family"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                      <input
                        name="price"
                        value={eventForm.price}
                        onChange={handleEventChange}
                        placeholder="Free, $5, Members: Free"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Registration URL (optional)</label>
                    <input
                      name="registrationUrl"
                      value={eventForm.registrationUrl || ''}
                      onChange={handleEventChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Age Suitability</label>
                      <input
                        name="ageSuitability"
                        value={eventForm.ageSuitability}
                        onChange={handleEventChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        name="status"
                        value={eventForm.status}
                        onChange={handleEventChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <option value="upcoming">Upcoming</option>
                        <option value="ongoing">Ongoing</option>
                        <option value="sold out">Sold out</option>
                        <option value="free">Free</option>
                        <option value="registration required">Registration required</option>
                      </select>
                    </div>
                  </div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="isUpcoming"
                      checked={eventForm.isUpcoming}
                      onChange={handleEventChange}
                      className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-700">Feature on homepage (Upcoming)</span>
                  </label>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                    <input
                      name="image"
                      value={eventForm.image}
                      onChange={handleEventChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt (short summary)</label>
                    <textarea
                      name="excerpt"
                      rows={2}
                      value={eventForm.excerpt}
                      onChange={handleEventChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Description</label>
                    <textarea
                      name="description"
                      rows={8}
                      value={eventForm.description}
                      onChange={handleEventChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="flex justify-end gap-3 p-6 pt-0">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 rounded-lg text-white font-semibold transition hover:opacity-90"
                style={{ backgroundColor: 'var(--color-green, #4A7C59)' }}
              >
                {editingItem ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}