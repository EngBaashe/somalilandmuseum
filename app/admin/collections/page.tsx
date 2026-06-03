'use client';

import { useState } from 'react';
import { FiPlus, FiSearch, FiPackage, FiBook, FiCamera, FiArchive, FiGrid, FiDatabase } from 'react-icons/fi';
import Image from 'next/image';
import { artifacts, categories } from '@/app/collections/data';
import type { Artifact, Category } from '@/app/collections/data';
import ArtifactTable from './ArtifactTable';
import ArtifactForm from './ArtifactForm';

// Map category slug to icon (only artifact categories)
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

  // Filter artifacts by category and search
  const filteredArtifacts = artifacts.filter((a) => {
    if (selectedCategory !== 'all' && a.category !== selectedCategory) return false;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      return a.nameEn.toLowerCase().includes(term) || a.description.toLowerCase().includes(term);
    }
    return true;
  });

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
    }
  };

  const handleSave = (data: Partial<Artifact>) => {
    console.log('Save', data);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Artifacts</h1>
          <p className="text-gray-600 text-sm md:text-base mt-1">
            Manage archaeological finds, manuscripts, photographs, traditional arts, natural history, and digital archive.
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="btn-primary flex items-center justify-center gap-2 text-sm md:text-base py-2 px-4 shadow-sm hover:shadow-md transition-all"
        >
          <FiPlus size={18} />
          <span>Add Artifact</span>
        </button>
      </div>

      {/* Category Cards – only artifact categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`text-left p-4 rounded-xl border-2 transition-all ${
              selectedCategory === cat.slug
                ? 'border-[var(--color-green)] bg-green-50 shadow-sm'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-2xl text-[var(--color-gold)]">{categoryIcons[cat.slug] || <FiPackage />}</div>
                <div>
                  <h3 className="font-serif font-semibold text-gray-900">{cat.name}</h3>
                  <p className="text-sm text-gray-500">{cat.count} items</p>
                </div>
              </div>
              {selectedCategory === cat.slug && (
                <div className="w-2 h-2 rounded-full bg-[var(--color-green)]" />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Search and Artifact Table */}
      <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <h2 className="text-xl font-serif font-semibold text-gray-900">
            {selectedCategory === 'all' ? 'All Artifacts' : categories.find(c => c.slug === selectedCategory)?.name || 'Artifacts'}
          </h2>
          <div className="relative w-full sm:w-64">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search artifacts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-9 w-full"
            />
          </div>
        </div>

        <ArtifactTable
          artifacts={filteredArtifacts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Add/Edit Modal */}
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