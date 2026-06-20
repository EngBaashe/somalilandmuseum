'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  FiPlus, FiEdit2, FiTrash2, FiPlay, FiPause, FiSearch, FiMic, FiX,
  FiChevronLeft, FiChevronRight, FiFilter
} from 'react-icons/fi';
import { oralHistoryRecordings as initialRecordings, type OralHistoryRecording } from '@/app/collections/data';

type Language = 'Somali' | 'English' | 'Arabic';

export default function OralHistoryPage() {
  const [recordings, setRecordings] = useState<OralHistoryRecording[]>(initialRecordings);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<OralHistoryRecording | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [languageFilter, setLanguageFilter] = useState<Language | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const audioRefs = useMemo(() => new Map<number, HTMLAudioElement>(), []);

  const [formData, setFormData] = useState<Partial<OralHistoryRecording>>({
    speaker: '',
    topic: '',
    duration: '',
    date: '',
    language: 'Somali',
    category: 'Folklore',
    transcript: '',
    audioUrl: '',
  });

  // Filter recordings
  const filteredRecordings = useMemo(() => {
    let filtered = recordings.filter(rec => {
      const matchesSearch = rec.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rec.topic.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLanguage = languageFilter === 'all' || rec.language === languageFilter;
      return matchesSearch && matchesLanguage;
    });
    // Sort by date descending (newest first)
    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [recordings, searchTerm, languageFilter]);

  // Pagination
  const totalItems = filteredRecordings.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRecordings = filteredRecordings.slice(startIndex, startIndex + itemsPerPage);

  const resetPagination = () => setCurrentPage(1);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    resetPagination();
  };

  const handleLanguageFilter = (lang: Language | 'all') => {
    setLanguageFilter(lang);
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

  const handleEdit = (rec: OralHistoryRecording) => {
    setEditing(rec);
    setFormData(rec);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete this recording permanently?')) {
      if (playingId === id && audioRefs.get(id)) {
        audioRefs.get(id)?.pause();
        setPlayingId(null);
        audioRefs.delete(id);
      }
      setRecordings(recordings.filter(r => r.id !== id));
      resetPagination();
    }
  };

  const handleSave = () => {
    if (editing) {
      setRecordings(recordings.map(r => r.id === editing.id ? { ...r, ...formData } as OralHistoryRecording : r));
    } else {
      const newId = Math.max(0, ...recordings.map(r => r.id), 0) + 1;
      setRecordings([...recordings, { ...formData, id: newId } as OralHistoryRecording]);
    }
    setShowForm(false);
    setEditing(null);
    setFormData({ speaker: '', topic: '', duration: '', date: '', language: 'Somali', category: 'Folklore', transcript: '', audioUrl: '' });
    resetPagination();
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const togglePlay = (id: number, audioUrl: string) => {
    if (playingId === id) {
      const audio = audioRefs.get(id);
      if (audio) {
        audio.pause();
        setPlayingId(null);
      }
    } else {
      if (playingId !== null && audioRefs.get(playingId)) {
        audioRefs.get(playingId)?.pause();
      }
      const audio = new Audio(audioUrl);
      audioRefs.set(id, audio);
      audio.play();
      setPlayingId(id);
      audio.onended = () => setPlayingId(null);
    }
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      audioRefs.forEach(audio => audio.pause());
      audioRefs.clear();
    };
  }, [audioRefs]);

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
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Oral History</h1>
            </div>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl">
              Manage audio recordings, transcripts, and speaker interviews – preserve living memory.
            </p>
          </div>
          <button
            onClick={() => {
              setEditing(null);
              setFormData({ speaker: '', topic: '', duration: '', date: '', language: 'Somali', category: 'Folklore', transcript: '', audioUrl: '' });
              setShowForm(true);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition shadow-md hover:shadow-lg"
            style={{ backgroundColor: 'var(--color-green, #4A7C59)', color: 'white' }}
          >
            <FiPlus size={18} />
            <span>Add Recording</span>
          </button>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
          <FiMic size={120} className="text-green-800" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Total Recordings</p>
          <p className="text-2xl font-bold text-gray-900">{recordings.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Languages</p>
          <p className="text-2xl font-bold text-gray-900">{new Set(recordings.map(r => r.language)).size}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Categories</p>
          <p className="text-2xl font-bold text-gray-900">{new Set(recordings.map(r => r.category)).size}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Total Duration</p>
          <p className="text-2xl font-bold text-gray-900">
            {Math.floor(recordings.reduce((acc, r) => {
              const [min, sec] = r.duration.split(':').map(Number);
              return acc + (min * 60 + (sec || 0));
            }, 0) / 60)} min
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by speaker or topic..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={languageFilter}
              onChange={(e) => handleLanguageFilter(e.target.value as Language | 'all')}
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Languages</option>
              <option value="Somali">Somali</option>
              <option value="English">English</option>
              <option value="Arabic">Arabic</option>
            </select>
          </div>
        </div>
      </div>

      {/* Recordings Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Speaker</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Topic</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Language</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Duration</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedRecordings.map((rec) => (
                <tr key={rec.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900">{rec.speaker}</td>
                  <td className="px-4 py-3 text-gray-600">{rec.topic}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-gray-500">{rec.date}</td>
                  <td className="px-4 py-3 hidden lg:table-cell text-gray-500">{rec.language}</td>
                  <td className="px-4 py-3 hidden sm:table-cell text-gray-500">{rec.duration}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => togglePlay(rec.id, rec.audioUrl)}
                        className="p-1 text-gray-500 hover:text-green-600 transition"
                        title={playingId === rec.id ? 'Pause' : 'Play'}
                      >
                        {playingId === rec.id ? <FiPause size={18} /> : <FiPlay size={18} />}
                      </button>
                      <button
                        onClick={() => handleEdit(rec)}
                        className="p-1 text-gray-500 hover:text-blue-600 transition"
                        title="Edit"
                      >
                        <FiEdit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(rec.id)}
                        className="p-1 text-gray-500 hover:text-red-600 transition"
                        title="Delete"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalItems === 0 && (
          <div className="text-center py-12 text-gray-500">No recordings found. Add your first oral history!</div>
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
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-serif font-bold text-gray-900">
                {editing ? 'Edit Recording' : 'Add Recording'}
              </h2>
              <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700">
                <FiX size={24} />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Speaker Name *</label>
                <input
                  name="speaker"
                  value={formData.speaker}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Topic / Title *</label>
                <input
                  name="topic"
                  value={formData.topic}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Recording Date</label>
                <input
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                  <select
                    name="language"
                    value={formData.language}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option>Somali</option>
                    <option>English</option>
                    <option>Arabic</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Duration (e.g., 12:34)</label>
                  <input
                    name="duration"
                    value={formData.duration}
                    onChange={handleFormChange}
                    placeholder="MM:SS"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleFormChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option>Folklore</option>
                  <option>History</option>
                  <option>Poetry</option>
                  <option>Personal Testimony</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Audio File URL (MP3) *</label>
                <input
                  name="audioUrl"
                  value={formData.audioUrl}
                  onChange={handleFormChange}
                  placeholder="https://example.com/recording.mp3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Transcript</label>
                <textarea
                  name="transcript"
                  rows={5}
                  value={formData.transcript}
                  onChange={handleFormChange}
                  placeholder="Full transcript of the recording..."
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