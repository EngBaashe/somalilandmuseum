'use client';

import { useState, useMemo } from 'react';
import {
  FiUpload, FiCopy, FiTrash2, FiFile, FiImage, FiFileText, FiMusic, FiCheck,
  FiSearch, FiX, FiChevronLeft, FiChevronRight, FiFilter, FiGrid
} from 'react-icons/fi';
import Image from 'next/image';

// Mock file data (replace with API later)
interface MediaFile {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'pdf' | 'audio' | 'other';
  size: string;
  uploadedAt: string;
}

const mockFiles: MediaFile[] = [
  { id: '1', name: 'laas-geel-panel.jpg', url: 'https://picsum.photos/id/104/400/300', type: 'image', size: '2.3 MB', uploadedAt: '2025-03-01' },
  { id: '2', name: 'catalog-2024.pdf', url: '/pdfs/catalog.pdf', type: 'pdf', size: '4.1 MB', uploadedAt: '2025-02-15' },
  { id: '3', name: 'oral-history-interview.mp3', url: '#', type: 'audio', size: '5.2 MB', uploadedAt: '2025-01-20' },
  { id: '4', name: 'exhibition-banner.png', url: 'https://picsum.photos/id/20/400/300', type: 'image', size: '1.8 MB', uploadedAt: '2025-03-10' },
  { id: '5', name: 'ancient-coin.jpg', url: 'https://picsum.photos/id/29/400/300', type: 'image', size: '3.1 MB', uploadedAt: '2025-03-12' },
  { id: '6', name: 'research-paper.pdf', url: '/pdfs/paper.pdf', type: 'pdf', size: '1.2 MB', uploadedAt: '2025-03-05' },
  { id: '7', name: 'folk-song.mp3', url: '#', type: 'audio', size: '3.8 MB', uploadedAt: '2025-02-28' },
  { id: '8', name: 'virtual-tour.jpg', url: 'https://picsum.photos/id/96/400/300', type: 'image', size: '2.9 MB', uploadedAt: '2025-03-08' },
];

export default function MediaLibraryPage() {
  const [files, setFiles] = useState<MediaFile[]>(mockFiles);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<MediaFile['type'] | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Filter files
  const filteredFiles = useMemo(() => {
    let filtered = files.filter(file => {
      const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'all' || file.type === typeFilter;
      return matchesSearch && matchesType;
    });
    // Sort by uploadedAt descending (newest first)
    return filtered.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
  }, [files, searchTerm, typeFilter]);

  // Pagination
  const totalItems = filteredFiles.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedFiles = filteredFiles.slice(startIndex, startIndex + itemsPerPage);

  const resetPagination = () => setCurrentPage(1);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    resetPagination();
  };

  const handleTypeFilter = (type: MediaFile['type'] | 'all') => {
    setTypeFilter(type);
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

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this file permanently?')) {
      setFiles(files.filter(f => f.id !== id));
      resetPagination();
    }
  };

  const handleUpload = (formData: FormData) => {
    // Mock upload – replace with actual API call
    console.log('Uploading:', Object.fromEntries(formData.entries()));
    alert('Upload functionality will connect to API. Mock upload simulated.');
    setShowUploadModal(false);
    // In real implementation, you would add the new file to state after successful upload
  };

  const getFileIcon = (type: MediaFile['type']) => {
    switch (type) {
      case 'image': return <FiImage className="text-blue-500" size={28} />;
      case 'pdf': return <FiFileText className="text-red-500" size={28} />;
      case 'audio': return <FiMusic className="text-purple-500" size={28} />;
      default: return <FiFile className="text-gray-500" size={28} />;
    }
  };

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="relative bg-gradient-to-r from-green-50 to-white rounded-2xl p-6 md:p-8 border border-green-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-green-600 rounded-full" />
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Media Library</h1>
            </div>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl">
              Upload, manage, and organize all media assets – images, PDFs, audio files, and more.
            </p>
          </div>
          <button
            onClick={() => setShowUploadModal(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition shadow-md hover:shadow-lg"
            style={{ backgroundColor: 'var(--color-green, #4A7C59)', color: 'white' }}
          >
            <FiUpload size={18} />
            <span>Upload Files</span>
          </button>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
          <FiGrid size={120} className="text-green-800" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Total Files</p>
          <p className="text-2xl font-bold text-gray-900">{files.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Images</p>
          <p className="text-2xl font-bold text-gray-900">{files.filter(f => f.type === 'image').length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">PDFs</p>
          <p className="text-2xl font-bold text-gray-900">{files.filter(f => f.type === 'pdf').length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Audio</p>
          <p className="text-2xl font-bold text-gray-900">{files.filter(f => f.type === 'audio').length}</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by file name..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={typeFilter}
              onChange={(e) => handleTypeFilter(e.target.value as MediaFile['type'] | 'all')}
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Types</option>
              <option value="image">Images</option>
              <option value="pdf">PDFs</option>
              <option value="audio">Audio</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      </div>

      {/* Media Grid */}
      <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
        <h2 className="text-lg font-serif font-semibold mb-4">All Assets</h2>
        
        {totalItems === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No files match your criteria. Try adjusting the search or filters.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {paginatedFiles.map((file) => (
                <div key={file.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition group bg-white">
                  <div className="aspect-video bg-gray-100 relative flex items-center justify-center">
                    {file.type === 'image' ? (
                      <Image src={file.url} alt={file.name} fill className="object-cover" />
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        {getFileIcon(file.type)}
                        <span className="text-xs text-gray-500 uppercase font-mono">{file.type}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="font-medium text-sm truncate" title={file.name}>{file.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{file.size} · {file.uploadedAt}</p>
                    <div className="flex justify-between mt-2 pt-2 border-t border-gray-100">
                      <button
                        onClick={() => handleCopyUrl(file.url, file.id)}
                        className="text-xs flex items-center gap-1 text-green-600 hover:text-green-800 transition"
                      >
                        {copiedId === file.id ? <FiCheck size={12} /> : <FiCopy size={12} />}
                        {copiedId === file.id ? 'Copied' : 'Copy URL'}
                      </button>
                      <button
                        onClick={() => handleDelete(file.id)}
                        className="text-xs flex items-center gap-1 text-red-600 hover:text-red-800 transition"
                      >
                        <FiTrash2 size={12} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">Show</span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                  className="px-2 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value={12}>12</option>
                  <option value={24}>24</option>
                  <option value={48}>48</option>
                  <option value={96}>96</option>
                </select>
                <span className="text-sm text-gray-600">per page</span>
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
          </>
        )}
      </div>

      {/* Upload Modal (mock) */}
      {showUploadModal && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setShowUploadModal(false)}
        >
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-serif font-bold text-gray-900">Upload Files</h2>
              <button onClick={() => setShowUploadModal(false)} className="text-gray-500 hover:text-gray-700">
                <FiX size={24} />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              handleUpload(formData);
            }} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Files</label>
                <input
                  type="file"
                  name="files"
                  multiple
                  accept="image/*,application/pdf,audio/*"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Supports images, PDFs, and audio files.</p>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-lg text-white font-semibold transition hover:opacity-90"
                  style={{ backgroundColor: 'var(--color-green, #4A7C59)' }}
                >
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}