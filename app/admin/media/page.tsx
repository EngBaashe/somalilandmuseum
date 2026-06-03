'use client';

import { useState } from 'react';
import { FiUpload, FiCopy, FiTrash2, FiFile, FiImage, FiFileText, FiMusic, FiCheck } from 'react-icons/fi';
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
];

export default function MediaLibraryPage() {
  const [files, setFiles] = useState<MediaFile[]>(mockFiles);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this file permanently?')) {
      setFiles(files.filter(f => f.id !== id));
    }
  };

  const handleUpload = () => {
    alert('Upload functionality will connect to API later. For now, mock only.');
  };

  const getFileIcon = (type: MediaFile['type']) => {
    switch (type) {
      case 'image': return <FiImage className="text-blue-500" size={24} />;
      case 'pdf': return <FiFileText className="text-red-500" size={24} />;
      case 'audio': return <FiMusic className="text-purple-500" size={24} />;
      default: return <FiFile className="text-gray-500" size={24} />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Media Library</h1>
          <p className="text-gray-600 text-sm mt-1">Upload, manage, and organize all media assets.</p>
        </div>
        <button onClick={handleUpload} className="btn-primary flex items-center gap-2">
          <FiUpload size={18} />
          Upload Files
        </button>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500">Total files</p>
          <p className="text-2xl font-bold">{files.length}</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500">Images</p>
          <p className="text-2xl font-bold">{files.filter(f => f.type === 'image').length}</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500">PDFs</p>
          <p className="text-2xl font-bold">{files.filter(f => f.type === 'pdf').length}</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500">Audio</p>
          <p className="text-2xl font-bold">{files.filter(f => f.type === 'audio').length}</p>
        </div>
      </div>

      {/* Media grid */}
      <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
        <h2 className="text-lg font-serif font-semibold mb-4">All Assets</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {files.map((file) => (
            <div key={file.id} className="border rounded-lg overflow-hidden hover:shadow-md transition group">
              <div className="aspect-video bg-gray-100 relative flex items-center justify-center">
                {file.type === 'image' ? (
                  <Image src={file.url} alt={file.name} fill className="object-cover" />
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    {getFileIcon(file.type)}
                    <span className="text-xs text-gray-500 uppercase">{file.type}</span>
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="font-medium text-sm truncate" title={file.name}>{file.name}</p>
                <p className="text-xs text-gray-500 mt-1">{file.size} · {file.uploadedAt}</p>
                <div className="flex justify-between mt-2 pt-2 border-t">
                  <button
                    onClick={() => handleCopyUrl(file.url, file.id)}
                    className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-800"
                  >
                    {copiedId === file.id ? <FiCheck size={12} /> : <FiCopy size={12} />}
                    {copiedId === file.id ? 'Copied' : 'Copy URL'}
                  </button>
                  <button
                    onClick={() => handleDelete(file.id)}
                    className="text-xs flex items-center gap-1 text-red-600 hover:text-red-800"
                  >
                    <FiTrash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {files.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No files yet. Click "Upload Files" to add media.
          </div>
        )}
      </div>
    </div>
  );
}