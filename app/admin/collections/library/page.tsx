'use client';

import { useState, useMemo } from 'react';
import {
  FiPlus, FiEdit2, FiTrash2, FiExternalLink, FiSearch, FiBookOpen, FiX,
  FiChevronLeft, FiChevronRight, FiFilter
} from 'react-icons/fi';
import Image from 'next/image';
import { publications as initialPublications, type Publication } from '@/app/collections/data';

type PublicationType = 'Book' | 'Research Paper' | 'Museum Catalog';

export default function LibraryPage() {
  const [publications, setPublications] = useState<Publication[]>(initialPublications);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Publication | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<PublicationType | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [formData, setFormData] = useState<Partial<Publication>>({
    title: '',
    author: '',
    year: new Date().getFullYear(),
    type: 'Book',
    cover: '',
    pdf: '',
  });

  // Filter publications
  const filteredPublications = useMemo(() => {
    let filtered = publications.filter(pub => {
      const matchesSearch = pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pub.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'all' || pub.type === typeFilter;
      return matchesSearch && matchesType;
    });
    // Sort by year descending (newest first)
    return filtered.sort((a, b) => b.year - a.year);
  }, [publications, searchTerm, typeFilter]);

  // Pagination
  const totalItems = filteredPublications.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPublications = filteredPublications.slice(startIndex, startIndex + itemsPerPage);

  const resetPagination = () => setCurrentPage(1);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    resetPagination();
  };

  const handleTypeFilter = (type: PublicationType | 'all') => {
    setTypeFilter(type);
    resetPagination();
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Optional: scroll to top of table
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  const handleEdit = (pub: Publication) => {
    setEditing(pub);
    setFormData(pub);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete this publication permanently?')) {
      setPublications(publications.filter(p => p.id !== id));
      resetPagination();
    }
  };

  const handleSave = () => {
    if (editing) {
      setPublications(publications.map(p => p.id === editing.id ? { ...p, ...formData } as Publication : p));
    } else {
      const newId = Math.max(0, ...publications.map(p => p.id), 0) + 1;
      setPublications([...publications, { ...formData, id: newId } as Publication]);
    }
    setShowForm(false);
    setEditing(null);
    setFormData({ title: '', author: '', year: new Date().getFullYear(), type: 'Book', cover: '', pdf: '' });
    resetPagination();
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="space-y-6">
      {/* Enhanced Header (like dashboard) */}
      <div className="relative bg-gradient-to-r from-green-50 to-white rounded-2xl p-6 md:p-8 border border-green-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-green-600 rounded-full" />
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Library Management</h1>
            </div>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl">
              Manage books, research papers, and museum catalogs – add, edit, or remove publications.
            </p>
          </div>
          <button
            onClick={() => {
              setEditing(null);
              setFormData({ title: '', author: '', year: new Date().getFullYear(), type: 'Book', cover: '', pdf: '' });
              setShowForm(true);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition shadow-md hover:shadow-lg"
            style={{ backgroundColor: 'var(--color-green, #4A7C59)', color: 'white' }}
          >
            <FiPlus size={18} />
            <span>Add Publication</span>
          </button>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
          <FiBookOpen size={120} className="text-green-800" />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by title or author..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={typeFilter}
              onChange={(e) => handleTypeFilter(e.target.value as PublicationType | 'all')}
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Types</option>
              <option value="Book">Books</option>
              <option value="Research Paper">Research Papers</option>
              <option value="Museum Catalog">Museum Catalogs</option>
            </select>
          </div>
        </div>
      </div>

      {/* Publications Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cover</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Author</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Year</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Type</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedPublications.map((pub) => (
                <tr key={pub.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="relative w-10 h-10 rounded-md overflow-hidden bg-gray-100">
                      <Image src={pub.cover} alt={pub.title} fill className="object-cover" />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{pub.title}</div>
                    <div className="text-xs text-gray-500 md:hidden">{pub.author}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap hidden md:table-cell text-gray-600">{pub.author}</td>
                  <td className="px-4 py-3 whitespace-nowrap hidden sm:table-cell text-gray-500">{pub.year}</td>
                  <td className="px-4 py-3 whitespace-nowrap hidden lg:table-cell">
                    <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">{pub.type}</span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleEdit(pub)} className="p-1 text-gray-500 hover:text-blue-600 transition" title="Edit">
                        <FiEdit2 size={18} />
                      </button>
                      <button onClick={() => handleDelete(pub.id)} className="p-1 text-gray-500 hover:text-red-600 transition" title="Delete">
                        <FiTrash2 size={18} />
                      </button>
                      <a href={pub.pdf} target="_blank" rel="noopener noreferrer" className="p-1 text-gray-500 hover:text-green-600 transition" title="Open PDF">
                        <FiExternalLink size={18} />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalItems === 0 && (
          <div className="text-center py-12 text-gray-500">No publications found. Add your first publication!</div>
        )}

        {/* Pagination Controls */}
        {totalItems > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 py-3 border-t border-gray-200">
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
                <option value={100}>100</option>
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
      {showForm && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setShowForm(false)}
        >
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-serif font-bold text-gray-900">
                {editing ? 'Edit Publication' : 'Add Publication'}
              </h2>
              <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700">
                <FiX size={24} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Author *</label>
                <input
                  name="author"
                  value={formData.author}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Year *</label>
                <input
                  name="year"
                  type="number"
                  value={formData.year}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="Book">Book</option>
                  <option value="Research Paper">Research Paper</option>
                  <option value="Museum Catalog">Museum Catalog</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image URL</label>
                <input
                  name="cover"
                  value={formData.cover}
                  onChange={handleFormChange}
                  placeholder="https://example.com/cover.jpg"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                {formData.cover && (
                  <div className="mt-2 relative h-20 w-20 rounded overflow-hidden">
                    <Image src={formData.cover} alt="Cover preview" fill className="object-cover" />
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">PDF File URL</label>
                <input
                  name="pdf"
                  value={formData.pdf}
                  onChange={handleFormChange}
                  placeholder="https://example.com/document.pdf"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 p-6 pt-0">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 rounded-lg text-white font-semibold transition hover:opacity-90"
                style={{ backgroundColor: 'var(--color-green, #4A7C59)' }}
              >
                {editing ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}