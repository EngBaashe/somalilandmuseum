'use client';

import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiFile, FiExternalLink } from 'react-icons/fi';
import Image from 'next/image';
import { publications as initialPublications, type Publication } from '@/app/collections/data';

export default function LibraryPage() {
  const [publications, setPublications] = useState<Publication[]>(initialPublications);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Publication | null>(null);
  const [formData, setFormData] = useState<Partial<Publication>>({
    title: '',
    author: '',
    year: new Date().getFullYear(),
    type: 'Book',
    cover: '',
    pdf: '',
  });

  const handleEdit = (pub: Publication) => {
    setEditing(pub);
    setFormData(pub);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete this publication?')) {
      setPublications(publications.filter(p => p.id !== id));
    }
  };

  const handleSave = () => {
    if (editing) {
      setPublications(publications.map(p => p.id === editing.id ? { ...p, ...formData } as Publication : p));
    } else {
      const newId = Math.max(0, ...publications.map(p => p.id)) + 1;
      setPublications([...publications, { ...formData, id: newId } as Publication]);
    }
    setShowForm(false);
    setEditing(null);
    setFormData({ title: '', author: '', year: new Date().getFullYear(), type: 'Book', cover: '', pdf: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Library Management</h1>
          <p className="text-gray-600 text-sm mt-1">Manage books, research papers, and museum catalogs.</p>
        </div>
        <button onClick={() => { setEditing(null); setFormData({ title: '', author: '', year: new Date().getFullYear(), type: 'Book', cover: '', pdf: '' }); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={18} /> Add Publication
        </button>
      </div>

      {/* Publications table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cover</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Author</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden sm:table-cell">Year</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Type</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {publications.map((pub) => (
                <tr key={pub.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="relative w-10 h-10 rounded-md overflow-hidden bg-gray-100">
                      <Image src={pub.cover} alt={pub.title} fill className="object-cover" />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{pub.title}</div>
                    <div className="text-xs text-gray-500 md:hidden">{pub.author}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell text-gray-600">{pub.author}</td>
                  <td className="px-6 py-4 whitespace-nowrap hidden sm:table-cell text-gray-500">{pub.year}</td>
                  <td className="px-6 py-4 whitespace-nowrap hidden lg:table-cell">
                    <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">{pub.type}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleEdit(pub)} className="text-gray-500 hover:text-blue-600"><FiEdit2 size={18} /></button>
                      <button onClick={() => handleDelete(pub.id)} className="text-gray-500 hover:text-red-600"><FiTrash2 size={18} /></button>
                      <a href={pub.pdf} target="_blank" className="text-gray-500 hover:text-green-600"><FiExternalLink size={18} /></a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {publications.length === 0 && (
          <div className="text-center py-12 text-gray-500">No publications found.</div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6">
            <h2 className="text-xl font-serif font-bold mb-4">{editing ? 'Edit Publication' : 'Add Publication'}</h2>
            <div className="space-y-4">
              <input name="title" value={formData.title} onChange={handleChange} placeholder="Title" className="input w-full" required />
              <input name="author" value={formData.author} onChange={handleChange} placeholder="Author" className="input w-full" required />
              <input name="year" type="number" value={formData.year} onChange={handleChange} placeholder="Year" className="input w-full" required />
              <select name="type" value={formData.type} onChange={handleChange} className="input w-full">
                <option>Book</option>
                <option>Research Paper</option>
                <option>Museum Catalog</option>
              </select>
              <input name="cover" value={formData.cover} onChange={handleChange} placeholder="Cover image URL" className="input w-full" />
              <input name="pdf" value={formData.pdf} onChange={handleChange} placeholder="PDF file URL" className="input w-full" />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 border rounded-md">Cancel</button>
              <button onClick={handleSave} className="btn-primary">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}