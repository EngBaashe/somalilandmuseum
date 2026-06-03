'use client';

import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiPlay, FiPause } from 'react-icons/fi';
import { oralHistoryRecordings as initialRecordings, type OralHistoryRecording } from '@/app/collections/data';

export default function OralHistoryPage() {
  const [recordings, setRecordings] = useState<OralHistoryRecording[]>(initialRecordings);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<OralHistoryRecording | null>(null);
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
  const [playingId, setPlayingId] = useState<number | null>(null);
  const audioRefs = useState<{ [key: number]: HTMLAudioElement }>({})[0];

  const handleEdit = (rec: OralHistoryRecording) => {
    setEditing(rec);
    setFormData(rec);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete this recording permanently?')) {
      setRecordings(recordings.filter(r => r.id !== id));
    }
  };

  const handleSave = () => {
    if (editing) {
      setRecordings(recordings.map(r => r.id === editing.id ? { ...r, ...formData } as OralHistoryRecording : r));
    } else {
      const newId = Math.max(0, ...recordings.map(r => r.id)) + 1;
      setRecordings([...recordings, { ...formData, id: newId } as OralHistoryRecording]);
    }
    setShowForm(false);
    setEditing(null);
    setFormData({ speaker: '', topic: '', duration: '', date: '', language: 'Somali', category: 'Folklore', transcript: '', audioUrl: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const togglePlay = (id: number, audioUrl: string) => {
    if (playingId === id) {
      const audio = audioRefs[id];
      if (audio) {
        audio.pause();
        setPlayingId(null);
      }
    } else {
      if (playingId !== null && audioRefs[playingId]) {
        audioRefs[playingId].pause();
      }
      const audio = new Audio(audioUrl);
      audioRefs[id] = audio;
      audio.play();
      setPlayingId(id);
      audio.onended = () => setPlayingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Oral History</h1>
          <p className="text-gray-600 text-sm mt-1">Manage audio recordings, transcripts, and speaker interviews.</p>
        </div>
        <button onClick={() => { setEditing(null); setFormData({ speaker: '', topic: '', duration: '', date: '', language: 'Somali', category: 'Folklore', transcript: '', audioUrl: '' }); setShowForm(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus size={18} /> Add Recording
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500">Total Recordings</p>
          <p className="text-2xl font-bold">{recordings.length}</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500">Languages</p>
          <p className="text-2xl font-bold">{new Set(recordings.map(r => r.language)).size}</p>
        </div>
      </div>

      {/* Recordings table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Speaker</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Topic</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Language</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden sm:table-cell">Duration</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recordings.map((rec) => (
                <tr key={rec.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{rec.speaker}</td>
                  <td className="px-6 py-4 text-gray-600">{rec.topic}</td>
                  <td className="px-6 py-4 hidden md:table-cell text-gray-500">{rec.date}</td>
                  <td className="px-6 py-4 hidden lg:table-cell text-gray-500">{rec.language}</td>
                  <td className="px-6 py-4 hidden sm:table-cell text-gray-500">{rec.duration}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => togglePlay(rec.id, rec.audioUrl)} className="text-gray-500 hover:text-green-600">
                        {playingId === rec.id ? <FiPause size={18} /> : <FiPlay size={18} />}
                      </button>
                      <button onClick={() => handleEdit(rec)} className="text-gray-500 hover:text-blue-600"><FiEdit2 size={18} /></button>
                      <button onClick={() => handleDelete(rec.id)} className="text-gray-500 hover:text-red-600"><FiTrash2 size={18} /></button>
                    </div>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {recordings.length === 0 && <div className="text-center py-12 text-gray-500">No recordings found.</div>}
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-xl font-serif font-bold mb-4">{editing ? 'Edit Recording' : 'Add Recording'}</h2>
            <div className="space-y-4">
              <input name="speaker" value={formData.speaker} onChange={handleChange} placeholder="Speaker name" className="input w-full" required />
              <input name="topic" value={formData.topic} onChange={handleChange} placeholder="Topic / Title" className="input w-full" required />
              <input name="date" type="date" value={formData.date} onChange={handleChange} className="input w-full" />
              <div className="grid grid-cols-2 gap-4">
                <select name="language" value={formData.language} onChange={handleChange} className="input">
                  <option>Somali</option>
                  <option>English</option>
                  <option>Arabic</option>
                </select>
                <input name="duration" value={formData.duration} onChange={handleChange} placeholder="Duration (e.g., 12:34)" className="input" />
              </div>
              <select name="category" value={formData.category} onChange={handleChange} className="input">
                <option>Folklore</option>
                <option>History</option>
                <option>Poetry</option>
                <option>Personal Testimony</option>
              </select>
              <input name="audioUrl" value={formData.audioUrl} onChange={handleChange} placeholder="Audio file URL (MP3)" className="input w-full" />
              <textarea name="transcript" rows={5} value={formData.transcript} onChange={handleChange} placeholder="Transcript text" className="input w-full" />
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