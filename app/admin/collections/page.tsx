'use client';

import { useState, useCallback, useRef } from 'react';
import { FiPlus, FiSearch, FiPackage, FiBook, FiCamera, FiArchive, FiGrid, FiDatabase } from 'react-icons/fi';
import { artifacts, categories } from '@/app/collections/data';
import type { Artifact, Category } from '@/app/collections/data';
import ArtifactTable from './ArtifactTable';
import ArtifactForm from './ArtifactForm';

const categoryIcons: Record<string, React.ReactNode> = {
  archaeology: <FiArchive />,
  manuscripts: <FiBook />,
  photographs: <FiCamera />,
  'traditional-arts': <FiGrid />,
  'natural-history': <FiDatabase />,
  'digital-archive': <FiGrid />,
};

export default function CollectionsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('archaeology');
  const [showForm, setShowForm] = useState(false);
  const [editingArtifact, setEditingArtifact] = useState<Artifact | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const tableRef = useRef<HTMLDivElement>(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filter artifacts by category and search
  const filteredArtifacts = artifacts.filter((a) => {
    if (selectedCategory !== 'all' && a.category !== selectedCategory) return false;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      return a.nameEn.toLowerCase().includes(term) || a.description.toLowerCase().includes(term);
    }
    return true;
  });

  // Pagination calculations
  const totalItems = filteredArtifacts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedArtifacts = filteredArtifacts.slice(startIndex, startIndex + itemsPerPage);

  // Reset to first page when filters change
  const resetPagination = () => setCurrentPage(1);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    resetPagination();
  };

  const handleCategoryClick = (slug: string) => {
    setSelectedCategory(slug);
    resetPagination();
    if (window.innerWidth < 768 && tableRef.current) {
      tableRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAdd = () => {
    setEditingArtifact(null);
    setShowForm(true);
  };

  const handleEdit = (artifact: Artifact) => {
    setEditingArtifact(artifact);
    setShowForm(true);
  };

  const handleDelete = (slug: string) => {
    if (confirm('Delete this artifact permanently?')) {
      console.log('Delete', slug);
      // After deletion, you might re-fetch data and reset pagination if needed
    }
  };

  const handleSave = (data: Partial<Artifact>) => {
    console.log('Save', data);
    setShowForm(false);
    // After saving, you might re-fetch and reset pagination
    resetPagination();
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Optional: scroll to top of table on page change
    if (tableRef.current) {
      tableRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // reset to first page
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header (like dashboard) */}
      <div className="relative bg-gradient-to-r from-green-50 to-white rounded-2xl p-6 md:p-8 border border-green-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-green-600 rounded-full" />
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Artifacts</h1>
            </div>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl">
              Manage archaeological finds, manuscripts, photographs, traditional arts, natural history, and digital archive.
            </p>
          </div>
          <button
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition shadow-md hover:shadow-lg"
            style={{ backgroundColor: 'var(--color-green, #4A7C59)', color: 'white' }}
          >
            <FiPlus size={18} />
            <span>Add Artifact</span>
          </button>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
          <FiArchive size={120} className="text-green-800" />
        </div>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => handleCategoryClick(cat.slug)}
            className={`text-left p-4 rounded-xl border-2 transition-all ${
              selectedCategory === cat.slug
                ? 'border-green-500 bg-green-50 shadow-sm'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-2xl" style={{ color: 'var(--color-green, #4A7C59)' }}>
                  {categoryIcons[cat.slug] || <FiPackage />}
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-gray-900">{cat.name}</h3>
                  <p className="text-sm text-gray-500">{cat.count} items</p>
                </div>
              </div>
              {selectedCategory === cat.slug && (
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-green, #4A7C59)' }} />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Search + Table (with ref for scrolling) */}
      <div ref={tableRef} className="bg-white rounded-xl shadow-sm p-4 md:p-6 scroll-mt-20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <h2 className="text-xl font-serif font-semibold text-gray-900">
            {selectedCategory === 'all'
              ? 'All Artifacts'
              : categories.find(c => c.slug === selectedCategory)?.name || 'Artifacts'}
          </h2>
          <div className="relative w-full sm:w-64">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search artifacts..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        <ArtifactTable
          artifacts={paginatedArtifacts}
          totalItems={totalItems}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Modal */}
      {showForm && (
        <ArtifactForm
          artifact={editingArtifact}
          onClose={() => setShowForm(false)}
          onSave={handleSave}
          categories={categories}
        />
      )}
    </div>
  );
}