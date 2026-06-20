'use client';

import { useState } from 'react';
import {
  FiSave, FiRefreshCw, FiDownload, FiKey, FiMail, FiGlobe, FiFacebook, FiInstagram,
  FiYoutube, FiTwitter, FiMapPin, FiPhone, FiClock, FiShield, FiAlertCircle
} from 'react-icons/fi';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');

  // General Settings
  const [general, setGeneral] = useState({
    museumName: 'Somaliland National Museum',
    museumNameSo: 'Matxafka Qaranka Somaliland',
    tagline: 'Preserving Our Heritage for Future Generations',
    email: 'info@somalilandmuseum.org',
    phone: '+252 63 681 9294',
    address: 'Main Road, Hargeisa, Somaliland',
    timezone: 'Africa/Mogadishu',
    language: 'en',
  });

  // Contact Details
  const [contact, setContact] = useState({
    contactEmail: 'contact@museum.so',
    bookingEmail: 'bookings@museum.so',
    supportEmail: 'support@museum.so',
    phonePrimary: '+252 63 681 9294',
    phoneSecondary: '+252 63 123 4567',
    address: 'Main Road, Hargeisa, Somaliland',
    mapUrl: 'https://maps.google.com/?q=Somaliland+Museum+Hargeisa',
  });

  // Social Media
  const [social, setSocial] = useState({
    facebook: 'https://facebook.com/somalilandmuseum',
    instagram: 'https://instagram.com/somalilandmuseum',
    youtube: 'https://youtube.com/somalilandmuseum',
    twitter: 'https://twitter.com/somalilandmuseum',
    linkedin: '',
  });

  // Email Notifications
  const [notifications, setNotifications] = useState({
    newArtifact: true,
    newNews: true,
    newEvent: true,
    userLogin: false,
    backupReport: true,
    weeklySummary: true,
    notificationEmail: 'admin@museum.so',
  });

  // API Keys
  const [apiKeys, setApiKeys] = useState([
    { id: '1', name: 'Public API Key', key: 'pk_live_abc123def456', createdAt: '2025-01-01', lastUsed: '2025-03-15' },
    { id: '2', name: 'Media Upload Key', key: 'media_xyz789', createdAt: '2025-02-10', lastUsed: '2025-03-14' },
  ]);

  const handleGeneralChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setGeneral({ ...general, [e.target.name]: e.target.value });
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSocial({ ...social, [e.target.name]: e.target.value });
  };

  const handleNotificationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setNotifications({ ...notifications, [name]: value });
  };

  const handleSave = async () => {
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
    setSuccess('Settings saved successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleRegenerateKey = (id: string) => {
    if (confirm('Regenerate this API key? Old key will stop working.')) {
      setApiKeys(apiKeys.map(k => k.id === id ? { ...k, key: `new_${Math.random().toString(36).substr(2, 12)}` } : k));
    }
  };

  const handleExportData = () => {
    alert('Export functionality will be implemented with real API.');
  };

  const handleBackup = () => {
    alert('Manual backup triggered. You will receive an email when ready.');
  };

  const tabs = [
    { id: 'general', label: 'General', icon: <FiGlobe size={16} /> },
    { id: 'contact', label: 'Contact', icon: <FiMapPin size={16} /> },
    { id: 'social', label: 'Social Media', icon: <FiFacebook size={16} /> },
    { id: 'notifications', label: 'Notifications', icon: <FiMail size={16} /> },
    { id: 'backup', label: 'Backup & Export', icon: <FiDownload size={16} /> },
    { id: 'api', label: 'API Keys', icon: <FiKey size={16} /> },
  ];

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="relative bg-gradient-to-r from-green-50 to-white rounded-2xl p-6 md:p-8 border border-green-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-green-600 rounded-full" />
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Settings</h1>
            </div>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl">
              Manage museum information, integrations, and system preferences.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
          <FiShield size={120} className="text-green-800" />
        </div>
      </div>

      {/* Tabs - horizontal scroll on mobile */}
      <div className="border-b border-gray-200 overflow-x-auto">
        <nav className="flex gap-1 sm:gap-4 min-w-max px-1" aria-label="Settings tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-b-2 border-green-500 text-green-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.label.charAt(0)}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Success message */}
      {success && (
        <div className="bg-green-50 border-l-4 border-green-600 text-green-700 px-4 py-3 rounded-md">
          {success}
        </div>
      )}

      {/* Content Panel */}
      <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
        {/* General Settings */}
        {activeTab === 'general' && (
          <div className="space-y-5">
            <h2 className="text-lg font-serif font-semibold text-gray-900">Museum Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Museum Name (English)</label>
                <input
                  name="museumName"
                  value={general.museumName}
                  onChange={handleGeneralChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Museum Name (Somali)</label>
                <input
                  name="museumNameSo"
                  value={general.museumNameSo}
                  onChange={handleGeneralChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
                <input
                  name="tagline"
                  value={general.tagline}
                  onChange={handleGeneralChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Main Email</label>
                <input
                  name="email"
                  type="email"
                  value={general.email}
                  onChange={handleGeneralChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Main Phone</label>
                <input
                  name="phone"
                  value={general.phone}
                  onChange={handleGeneralChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  name="address"
                  value={general.address}
                  onChange={handleGeneralChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
                <select
                  name="timezone"
                  value={general.timezone}
                  onChange={handleGeneralChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option>Africa/Mogadishu</option>
                  <option>Africa/Nairobi</option>
                  <option>UTC</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Default Language</label>
                <select
                  name="language"
                  value={general.language}
                  onChange={handleGeneralChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="en">English</option>
                  <option value="so">Somali</option>
                  <option value="ar">Arabic</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Contact Details */}
        {activeTab === 'contact' && (
          <div className="space-y-5">
            <h2 className="text-lg font-serif font-semibold text-gray-900">Contact & Location</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">General Contact Email</label>
                <input
                  name="contactEmail"
                  value={contact.contactEmail}
                  onChange={handleContactChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Booking Email</label>
                <input
                  name="bookingEmail"
                  value={contact.bookingEmail}
                  onChange={handleContactChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Support Email</label>
                <input
                  name="supportEmail"
                  value={contact.supportEmail}
                  onChange={handleContactChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Primary Phone</label>
                <input
                  name="phonePrimary"
                  value={contact.phonePrimary}
                  onChange={handleContactChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Phone</label>
                <input
                  name="phoneSecondary"
                  value={contact.phoneSecondary}
                  onChange={handleContactChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                <textarea
                  name="address"
                  rows={2}
                  value={contact.address}
                  onChange={handleContactChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Google Maps URL</label>
                <input
                  name="mapUrl"
                  value={contact.mapUrl}
                  onChange={handleContactChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Social Media */}
        {activeTab === 'social' && (
          <div className="space-y-5">
            <h2 className="text-lg font-serif font-semibold text-gray-900">Social Media Links</h2>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2 sm:w-32">
                  <FiFacebook className="text-blue-600 text-xl flex-shrink-0" />
                  <span className="text-sm text-gray-600">Facebook</span>
                </div>
                <input
                  name="facebook"
                  value={social.facebook}
                  onChange={handleSocialChange}
                  placeholder="https://facebook.com/..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2 sm:w-32">
                  <FiInstagram className="text-pink-600 text-xl flex-shrink-0" />
                  <span className="text-sm text-gray-600">Instagram</span>
                </div>
                <input
                  name="instagram"
                  value={social.instagram}
                  onChange={handleSocialChange}
                  placeholder="https://instagram.com/..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2 sm:w-32">
                  <FiYoutube className="text-red-600 text-xl flex-shrink-0" />
                  <span className="text-sm text-gray-600">YouTube</span>
                </div>
                <input
                  name="youtube"
                  value={social.youtube}
                  onChange={handleSocialChange}
                  placeholder="https://youtube.com/..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2 sm:w-32">
                  <FiTwitter className="text-blue-400 text-xl flex-shrink-0" />
                  <span className="text-sm text-gray-600">Twitter/X</span>
                </div>
                <input
                  name="twitter"
                  value={social.twitter}
                  onChange={handleSocialChange}
                  placeholder="https://twitter.com/..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2 sm:w-32">
                  <FiGlobe className="text-gray-600 text-xl flex-shrink-0" />
                  <span className="text-sm text-gray-600">LinkedIn</span>
                </div>
                <input
                  name="linkedin"
                  value={social.linkedin}
                  onChange={handleSocialChange}
                  placeholder="https://linkedin.com/..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Notifications */}
        {activeTab === 'notifications' && (
          <div className="space-y-5">
            <h2 className="text-lg font-serif font-semibold text-gray-900">Email Notifications</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="newArtifact"
                  checked={notifications.newArtifact}
                  onChange={handleNotificationChange}
                  className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span className="text-gray-700">New artifact added</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="newNews"
                  checked={notifications.newNews}
                  onChange={handleNotificationChange}
                  className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span className="text-gray-700">New news article published</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="newEvent"
                  checked={notifications.newEvent}
                  onChange={handleNotificationChange}
                  className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span className="text-gray-700">New event created</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="userLogin"
                  checked={notifications.userLogin}
                  onChange={handleNotificationChange}
                  className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span className="text-gray-700">User login alerts (admin logins)</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="backupReport"
                  checked={notifications.backupReport}
                  onChange={handleNotificationChange}
                  className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span className="text-gray-700">Backup completion reports</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="weeklySummary"
                  checked={notifications.weeklySummary}
                  onChange={handleNotificationChange}
                  className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span className="text-gray-700">Weekly activity summary</span>
              </label>
              <div className="mt-4 pt-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Notification Email</label>
                <input
                  type="email"
                  name="notificationEmail"
                  value={notifications.notificationEmail}
                  onChange={handleNotificationChange}
                  className="w-full md:w-96 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Backup & Export */}
        {activeTab === 'backup' && (
          <div className="space-y-6">
            <h2 className="text-lg font-serif font-semibold text-gray-900">Backup & Export</h2>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-medium text-gray-900 mb-2">Manual Backup</h3>
              <p className="text-sm text-gray-600 mb-3">Create a full backup of all museum content, media, and database.</p>
              <button
                onClick={handleBackup}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition shadow-sm hover:shadow-md"
                style={{ backgroundColor: 'var(--color-green, #4A7C59)', color: 'white' }}
              >
                <FiRefreshCw size={16} /> Run Backup Now
              </button>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-medium text-gray-900 mb-2">Export Data</h3>
              <p className="text-sm text-gray-600 mb-3">Export collections, news, events, and settings as JSON or CSV.</p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleExportData}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition"
                >
                  <FiDownload size={16} /> Export Artifacts (CSV)
                </button>
                <button
                  onClick={handleExportData}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition"
                >
                  <FiDownload size={16} /> Export News & Events (JSON)
                </button>
                <button
                  onClick={handleExportData}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition"
                >
                  <FiDownload size={16} /> Full Database Backup (SQL)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* API Keys */}
        {activeTab === 'api' && (
          <div className="space-y-5">
            <h2 className="text-lg font-serif font-semibold text-gray-900">API Keys</h2>
            <p className="text-sm text-gray-600">Manage access keys for external integrations and content delivery.</p>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">API Key</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Created</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Last Used</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {apiKeys.map((key) => (
                    <tr key={key.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">{key.name}</td>
                      <td className="px-4 py-3 font-mono text-sm text-gray-500">{key.key}</td>
                      <td className="px-4 py-3 hidden md:table-cell text-gray-500">{key.createdAt}</td>
                      <td className="px-4 py-3 hidden lg:table-cell text-gray-500">{key.lastUsed}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleRegenerateKey(key.id)}
                          className="text-sm text-blue-600 hover:text-blue-800 transition"
                        >
                          Regenerate
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button
              className="inline-flex items-center gap-2 text-sm text-green-700 hover:text-green-800 transition"
            >
              <FiKey size={14} /> Generate New API Key
            </button>
          </div>
        )}

        {/* Save Button (visible on all tabs) */}
        <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-lg text-white font-semibold transition shadow-sm hover:shadow-md disabled:opacity-70"
            style={{ backgroundColor: 'var(--color-green, #4A7C59)' }}
          >
            <FiSave size={18} />
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}