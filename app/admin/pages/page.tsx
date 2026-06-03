'use client';

import { useState } from 'react';
import { artifacts } from '@/app/collections/data';
import type { Artifact } from '@/app/collections/data';

type PageKey =
  | 'home'
  | 'about'
  | 'history'
  | 'leadership'
  | 'contact'
  | 'visit'
  | 'privacy'
  | 'terms'
  | 'accessibility'
  | 'virtual-tour';

// Mock data – replace with API later
const initialPageData: Record<PageKey, any> = {
  home: {
    heroSlides: [
      'https://picsum.photos/id/104/1920/1080',
      'https://picsum.photos/id/20/1920/1080',
      'https://picsum.photos/id/119/1920/1080',
    ],
    heroHeadline: 'Preserving Somaliland&#39;s Heritage',
    heroSubtitle: 'Discover the treasures of Somaliland’s history and culture.',
    welcomeTitle: 'Welcome to Somaliland National Museum',
    welcomeText:
      'Explore thousands of years of history, from ancient rock art to modern artifacts...',
    featuredArtifactIds: ['ancient-rock-art-panel', 'traditional-jewelry', 'bronze-age-tools'],
    virtualTourTitle: 'Explore the Museum From Anywhere',
    virtualTourDescription:
      'Can’t visit in person? Our immersive 360° virtual tour...',
    virtualTourFeatures: [
      'High-resolution 360° gallery views',
      'Audio guides available in 3 languages',
      'Interactive hotspots with expert insights',
    ],
    virtualTourImage: 'https://picsum.photos/id/20/800/600',
    visitCardHours: 'Tue–Sat: 9am–5pm<br />Sun: 12pm–5pm<br />Mon: Closed',
    visitCardAddress: 'Main Road, Hargeisa, Somaliland',
    visitCardFeatures: [
      'Guided tours daily (10am, 12pm, 2pm)',
      'Special rates for students & groups',
      'Fully accessible facilities',
    ],
    videoBackgroundHeading: 'Discover the Soul of Somaliland',
    videoBackgroundSubtitle: 'Step inside a journey through ancient civilizations...',
    videoBackgroundUrl: '/videos/museum.mp4',
  },
  about: {
    heroImages: [
      'https://upload.wikimedia.org/wikipedia/commons/a/af/Flag_of_Somaliland.svg',
      'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg',
    ],
    heroTitle: 'About the Museum',
    heroSubtitle:
      'Preserving, interpreting and celebrating the rich heritage of Somaliland since 1972.',
    missionText:
      'The Somaliland National Museum exists to collect, preserve, research, and exhibit the cultural and natural heritage of Somaliland.',
    quoteText:
      'A nation that forgets its past has no future. Our museum is the keeper of memory...',
    quoteAuthor: 'Director of Museums, Somaliland',
    stats: [
      { label: 'Artifacts', value: '10000' },
      { label: 'Galleries', value: '5' },
      { label: 'Staff & Researchers', value: '50' },
      { label: 'Year Established', value: '1972' },
    ],
    overviewText:
      'Located in the heart of Hargeisa, the Somaliland National Museum is the premier cultural institution...',
    locationAddress: 'Jigjiga Street, Hargeisa, Somaliland',
    locationHours: 'Open daily 9:00 AM – 5:00 PM (Friday 2:00 PM – 5:00 PM)',
    timeline: [
      { year: '1972', title: 'Foundation', description: 'Museum established...' },
      { year: '1991', title: 'Post-War Revival', description: 'Collections recovered...' },
      { year: '2000', title: 'New Wing', description: 'Expansion of exhibition spaces...' },
      { year: '2015', title: 'Digital Archive', description: 'Launch of online collections...' },
      { year: '2024', title: 'Modernization', description: 'Renovation and new visitor experience...' },
    ],
    coreValues: [
      { title: 'Preservation', description: 'Safeguarding Somaliland\'s heritage...' },
      { title: 'Education', description: 'Inspiring learning through history...' },
      { title: 'Community', description: 'Engaging local communities...' },
      { title: 'Sustainability', description: 'Responsible stewardship...' },
    ],
    directorMessage:
      'Welcome to the Somaliland National Museum. Our institution is not just a building full of old objects...',
    directorSignature: 'Dr. Ahmed Dualeh, Director General',
    openingTitle: 'The Opening of the Museum',
    openingText:
      'The Somaliland National Museum was officially inaugurated on March 15, 1972...',
    openingVideoUrl: 'https://www.youtube.com/embed/Y4Ztnf3LVF4',
    ctaButton1Label: 'Plan Your Visit',
    ctaButton1Link: '/visit',
    ctaButton2Label: 'Contact Us',
    ctaButton2Link: '/contact',
  },
  history: {
    title: 'History of the Museum',
    content: 'Detailed history content...',
  },
  leadership: {
    team: [
      {
        name: 'Dr. Ahmed Dualeh',
        title: 'Director General',
        bio: '',
        photo: '',
      },
    ],
  },
  contact: {
    email: 'info@museum.so',
    phone: '+252 63 681 9294',
    address: 'Main Road, Hargeisa',
    mapUrl: '',
  },
  visit: {
    hours: 'Tue–Sat: 9am–5pm, Sun: 12pm–5pm',
    tickets: 'Adults: $5, Students: $2',
    location: 'Main Road, Hargeisa',
    accessibility: 'Wheelchair accessible',
  },
  privacy: {
    title: 'Privacy Policy',
    content: 'Privacy policy content...',
  },
  terms: {
    title: 'Terms of Use',
    content: 'Terms content...',
  },
  accessibility: {
    title: 'Accessibility',
    content: 'Accessibility statement...',
  },
  'virtual-tour': {
    title: 'Virtual Tour',
    embedUrl: 'https://example.com/tour',
    description: 'Explore the museum online.',
  },
};

export default function PagesPage() {
  const [activePage, setActivePage] = useState<PageKey>('home');
  const [pageData, setPageData] = useState(initialPageData);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSave = async () => {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSaving(false);
    setSuccess('Changes saved successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const updateField = (page: PageKey, field: string, value: any) => {
    setPageData((prev) => ({
      ...prev,
      [page]: { ...prev[page], [field]: value },
    }));
  };

  const updateNestedArray = (
    page: PageKey,
    arrayField: string,
    index: number,
    field: string,
    value: any
  ) => {
    const newArray = [...pageData[page][arrayField]];
    newArray[index] = { ...newArray[index], [field]: value };
    updateField(page, arrayField, newArray);
  };

  const addToArray = (page: PageKey, arrayField: string, template: any) => {
    updateField(page, arrayField, [...pageData[page][arrayField], template]);
  };

  const removeFromArray = (page: PageKey, arrayField: string, index: number) => {
    const newArray = pageData[page][arrayField].filter(
      (_: any, i: number) => i !== index
    );
    updateField(page, arrayField, newArray);
  };

  const tabs: { key: PageKey; label: string }[] = [
    { key: 'home', label: 'Homepage' },
    { key: 'about', label: 'About' },
    { key: 'history', label: 'History' },
    { key: 'leadership', label: 'Leadership' },
    { key: 'contact', label: 'Contact' },
    { key: 'visit', label: 'Visit' },
    { key: 'privacy', label: 'Privacy' },
    { key: 'terms', label: 'Terms' },
    { key: 'accessibility', label: 'Accessibility' },
    { key: 'virtual-tour', label: 'Virtual Tour' },
  ];

  const getArtifactById = (id: string) => artifacts.find((a) => a.slug === id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Pages</h1>
        <p className="text-gray-600 text-sm mt-1">Edit static content for your museum website.</p>
      </div>

      {success && (
        <div className="bg-green-50 border-l-4 border-green-600 text-green-700 px-4 py-3 rounded-md">
          {success}
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-gray-200 overflow-x-auto">
        <nav className="flex gap-1 sm:gap-3 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActivePage(tab.key)}
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                activePage === tab.key
                  ? 'border-b-2 text-[var(--color-green)] border-[var(--color-green)]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Forms */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        {/* HOMEPAGE */}
        {activePage === 'home' && (
          <div className="space-y-6">
            <h2 className="text-lg font-serif font-semibold">Homepage Settings</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hero Slides (image URLs, one per line)
              </label>
              <textarea
                rows={3}
                value={pageData.home.heroSlides.join('\n')}
                onChange={(e) =>
                  updateField('home', 'heroSlides', e.target.value.split('\n').filter((l) => l.trim()))
                }
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hero Headline (HTML allowed)
              </label>
              <input
                value={pageData.home.heroHeadline}
                onChange={(e) => updateField('home', 'heroHeadline', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
              <textarea
                rows={2}
                value={pageData.home.heroSubtitle}
                onChange={(e) => updateField('home', 'heroSubtitle', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Welcome Title</label>
              <input
                value={pageData.home.welcomeTitle}
                onChange={(e) => updateField('home', 'welcomeTitle', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Welcome Text</label>
              <textarea
                rows={3}
                value={pageData.home.welcomeText}
                onChange={(e) => updateField('home', 'welcomeText', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Featured Artifacts (select from existing)
              </label>
              <div className="border rounded-md p-3 max-h-60 overflow-y-auto">
                {artifacts.map((artifact) => (
                  <label key={artifact.slug} className="flex items-center gap-2 py-1">
                    <input
                      type="checkbox"
                      checked={pageData.home.featuredArtifactIds.includes(artifact.slug)}
                      onChange={(e) => {
                        const current = pageData.home.featuredArtifactIds;
                        const newIds = e.target.checked
                          ? [...current, artifact.slug]
                          : current.filter((id: string) => id !== artifact.slug);
                        updateField('home', 'featuredArtifactIds', newIds);
                      }}
                    />
                    <span className="text-sm">
                      {artifact.nameEn} ({artifact.category})
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Virtual Tour Title</label>
              <input
                value={pageData.home.virtualTourTitle}
                onChange={(e) => updateField('home', 'virtualTourTitle', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Virtual Tour Description
              </label>
              <textarea
                rows={3}
                value={pageData.home.virtualTourDescription}
                onChange={(e) => updateField('home', 'virtualTourDescription', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Virtual Tour Features (one per line)
              </label>
              <textarea
                rows={3}
                value={pageData.home.virtualTourFeatures.join('\n')}
                onChange={(e) =>
                  updateField('home', 'virtualTourFeatures', e.target.value.split('\n'))
                }
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Virtual Tour Image URL
              </label>
              <input
                value={pageData.home.virtualTourImage}
                onChange={(e) => updateField('home', 'virtualTourImage', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Visit Card Hours (HTML allowed)
              </label>
              <textarea
                rows={2}
                value={pageData.home.visitCardHours}
                onChange={(e) => updateField('home', 'visitCardHours', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Visit Card Address
              </label>
              <input
                value={pageData.home.visitCardAddress}
                onChange={(e) => updateField('home', 'visitCardAddress', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Visit Card Features (one per line)
              </label>
              <textarea
                rows={3}
                value={pageData.home.visitCardFeatures.join('\n')}
                onChange={(e) =>
                  updateField('home', 'visitCardFeatures', e.target.value.split('\n'))
                }
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Video Background Heading
              </label>
              <input
                value={pageData.home.videoBackgroundHeading}
                onChange={(e) => updateField('home', 'videoBackgroundHeading', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Video Background Subtitle
              </label>
              <textarea
                rows={2}
                value={pageData.home.videoBackgroundSubtitle}
                onChange={(e) => updateField('home', 'videoBackgroundSubtitle', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Video Background URL (MP4)
              </label>
              <input
                value={pageData.home.videoBackgroundUrl}
                onChange={(e) => updateField('home', 'videoBackgroundUrl', e.target.value)}
                className="input w-full"
              />
            </div>
          </div>
        )}

        {/* ABOUT PAGE */}
        {activePage === 'about' && (
          <div className="space-y-6">
            <h2 className="text-lg font-serif font-semibold">About Page Settings</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hero Images (URLs, one per line)
              </label>
              <textarea
                rows={2}
                value={pageData.about.heroImages.join('\n')}
                onChange={(e) =>
                  updateField('about', 'heroImages', e.target.value.split('\n').filter((l) => l.trim()))
                }
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
              <input
                value={pageData.about.heroTitle}
                onChange={(e) => updateField('about', 'heroTitle', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
              <textarea
                rows={2}
                value={pageData.about.heroSubtitle}
                onChange={(e) => updateField('about', 'heroSubtitle', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mission Statement</label>
              <textarea
                rows={3}
                value={pageData.about.missionText}
                onChange={(e) => updateField('about', 'missionText', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quote Text</label>
              <textarea
                rows={2}
                value={pageData.about.quoteText}
                onChange={(e) => updateField('about', 'quoteText', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quote Author</label>
              <input
                value={pageData.about.quoteAuthor}
                onChange={(e) => updateField('about', 'quoteAuthor', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Statistics (4 items: label, value)
              </label>
              {pageData.about.stats.map((stat: any, idx: number) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input
                    placeholder="Label"
                    value={stat.label}
                    onChange={(e) => updateNestedArray('about', 'stats', idx, 'label', e.target.value)}
                    className="input flex-1"
                  />
                  <input
                    placeholder="Value"
                    value={stat.value}
                    onChange={(e) => updateNestedArray('about', 'stats', idx, 'value', e.target.value)}
                    className="input w-32"
                  />
                </div>
              ))}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Overview Text</label>
              <textarea
                rows={4}
                value={pageData.about.overviewText}
                onChange={(e) => updateField('about', 'overviewText', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location Address</label>
              <input
                value={pageData.about.locationAddress}
                onChange={(e) => updateField('about', 'locationAddress', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location Hours</label>
              <input
                value={pageData.about.locationHours}
                onChange={(e) => updateField('about', 'locationHours', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Timeline (year, title, description)
              </label>
              {pageData.about.timeline.map((item: any, idx: number) => (
                <div key={idx} className="border rounded p-3 mb-2">
                  <input
                    placeholder="Year"
                    value={item.year}
                    onChange={(e) => updateNestedArray('about', 'timeline', idx, 'year', e.target.value)}
                    className="input w-full mb-1"
                  />
                  <input
                    placeholder="Title"
                    value={item.title}
                    onChange={(e) => updateNestedArray('about', 'timeline', idx, 'title', e.target.value)}
                    className="input w-full mb-1"
                  />
                  <textarea
                    placeholder="Description"
                    rows={2}
                    value={item.description}
                    onChange={(e) =>
                      updateNestedArray('about', 'timeline', idx, 'description', e.target.value)
                    }
                    className="input w-full"
                  />
                  <button
                    onClick={() => removeFromArray('about', 'timeline', idx)}
                    className="text-red-600 text-sm mt-1"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  addToArray('about', 'timeline', { year: '', title: '', description: '' })
                }
                className="text-green-600 text-sm"
              >
                + Add Timeline Item
              </button>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Core Values (title, description)
              </label>
              {pageData.about.coreValues.map((val: any, idx: number) => (
                <div key={idx} className="border rounded p-3 mb-2">
                  <input
                    placeholder="Title"
                    value={val.title}
                    onChange={(e) => updateNestedArray('about', 'coreValues', idx, 'title', e.target.value)}
                    className="input w-full mb-1"
                  />
                  <textarea
                    placeholder="Description"
                    rows={2}
                    value={val.description}
                    onChange={(e) =>
                      updateNestedArray('about', 'coreValues', idx, 'description', e.target.value)
                    }
                    className="input w-full"
                  />
                  <button
                    onClick={() => removeFromArray('about', 'coreValues', idx)}
                    className="text-red-600 text-sm mt-1"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                onClick={() => addToArray('about', 'coreValues', { title: '', description: '' })}
                className="text-green-600 text-sm"
              >
                + Add Core Value
              </button>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Director's Message
              </label>
              <textarea
                rows={4}
                value={pageData.about.directorMessage}
                onChange={(e) => updateField('about', 'directorMessage', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Director's Signature
              </label>
              <input
                value={pageData.about.directorSignature}
                onChange={(e) => updateField('about', 'directorSignature', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Opening Section Title
              </label>
              <input
                value={pageData.about.openingTitle}
                onChange={(e) => updateField('about', 'openingTitle', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Opening Section Text
              </label>
              <textarea
                rows={4}
                value={pageData.about.openingText}
                onChange={(e) => updateField('about', 'openingText', e.target.value)}
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Opening Video Embed URL (YouTube)
              </label>
              <input
                value={pageData.about.openingVideoUrl}
                onChange={(e) => updateField('about', 'openingVideoUrl', e.target.value)}
                className="input w-full"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CTA Button 1 Label
                </label>
                <input
                  value={pageData.about.ctaButton1Label}
                  onChange={(e) => updateField('about', 'ctaButton1Label', e.target.value)}
                  className="input w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CTA Button 1 Link
                </label>
                <input
                  value={pageData.about.ctaButton1Link}
                  onChange={(e) => updateField('about', 'ctaButton1Link', e.target.value)}
                  className="input w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CTA Button 2 Label
                </label>
                <input
                  value={pageData.about.ctaButton2Label}
                  onChange={(e) => updateField('about', 'ctaButton2Label', e.target.value)}
                  className="input w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CTA Button 2 Link
                </label>
                <input
                  value={pageData.about.ctaButton2Link}
                  onChange={(e) => updateField('about', 'ctaButton2Link', e.target.value)}
                  className="input w-full"
                />
              </div>
            </div>
          </div>
        )}

        {/* SIMPLE PAGES */}
        {(activePage === 'history' ||
          activePage === 'leadership' ||
          activePage === 'contact' ||
          activePage === 'visit' ||
          activePage === 'privacy' ||
          activePage === 'terms' ||
          activePage === 'accessibility' ||
          activePage === 'virtual-tour') && (
          <div className="space-y-4">
            <h2 className="text-lg font-serif font-semibold capitalize">
              {activePage.replace('-', ' ')} Page Settings
            </h2>

            {activePage === 'history' && (
              <>
                <div>
                  <label className="block text-sm font-medium">Title</label>
                  <input
                    value={pageData.history.title}
                    onChange={(e) => updateField('history', 'title', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">Content</label>
                  <textarea
                    rows={8}
                    value={pageData.history.content}
                    onChange={(e) => updateField('history', 'content', e.target.value)}
                    className="input w-full"
                  />
                </div>
              </>
            )}

            {activePage === 'leadership' && (
              <div>
                <label className="block text-sm font-medium mb-2">Team Members</label>
                {pageData.leadership.team.map((member: any, idx: number) => (
                  <div key={idx} className="border rounded p-3 mb-3">
                    <input
                      placeholder="Name"
                      value={member.name}
                      onChange={(e) => updateNestedArray('leadership', 'team', idx, 'name', e.target.value)}
                      className="input w-full mb-1"
                    />
                    <input
                      placeholder="Title"
                      value={member.title}
                      onChange={(e) =>
                        updateNestedArray('leadership', 'team', idx, 'title', e.target.value)
                      }
                      className="input w-full mb-1"
                    />
                    <textarea
                      placeholder="Bio"
                      rows={2}
                      value={member.bio}
                      onChange={(e) => updateNestedArray('leadership', 'team', idx, 'bio', e.target.value)}
                      className="input w-full mb-1"
                    />
                    <input
                      placeholder="Photo URL"
                      value={member.photo}
                      onChange={(e) =>
                        updateNestedArray('leadership', 'team', idx, 'photo', e.target.value)
                      }
                      className="input w-full"
                    />
                    <button
                      onClick={() => removeFromArray('leadership', 'team', idx)}
                      className="text-red-600 text-sm mt-1"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  onClick={() =>
                    addToArray('leadership', 'team', { name: '', title: '', bio: '', photo: '' })
                  }
                  className="text-green-600 text-sm"
                >
                  + Add Team Member
                </button>
              </div>
            )}

            {activePage === 'contact' && (
              <>
                <div>
                  <label>Email</label>
                  <input
                    value={pageData.contact.email}
                    onChange={(e) => updateField('contact', 'email', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label>Phone</label>
                  <input
                    value={pageData.contact.phone}
                    onChange={(e) => updateField('contact', 'phone', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label>Address</label>
                  <textarea
                    rows={2}
                    value={pageData.contact.address}
                    onChange={(e) => updateField('contact', 'address', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label>Map URL (Google Maps)</label>
                  <input
                    value={pageData.contact.mapUrl}
                    onChange={(e) => updateField('contact', 'mapUrl', e.target.value)}
                    className="input w-full"
                  />
                </div>
              </>
            )}

            {activePage === 'visit' && (
              <>
                <div>
                  <label>Opening Hours</label>
                  <textarea
                    rows={2}
                    value={pageData.visit.hours}
                    onChange={(e) => updateField('visit', 'hours', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label>Ticket Prices</label>
                  <textarea
                    rows={2}
                    value={pageData.visit.tickets}
                    onChange={(e) => updateField('visit', 'tickets', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label>Location Description</label>
                  <textarea
                    rows={2}
                    value={pageData.visit.location}
                    onChange={(e) => updateField('visit', 'location', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label>Accessibility Info</label>
                  <textarea
                    rows={2}
                    value={pageData.visit.accessibility}
                    onChange={(e) => updateField('visit', 'accessibility', e.target.value)}
                    className="input w-full"
                  />
                </div>
              </>
            )}

            {activePage === 'privacy' && (
              <>
                <div>
                  <label>Title</label>
                  <input
                    value={pageData.privacy.title}
                    onChange={(e) => updateField('privacy', 'title', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label>Content</label>
                  <textarea
                    rows={8}
                    value={pageData.privacy.content}
                    onChange={(e) => updateField('privacy', 'content', e.target.value)}
                    className="input w-full"
                  />
                </div>
              </>
            )}

            {activePage === 'terms' && (
              <>
                <div>
                  <label>Title</label>
                  <input
                    value={pageData.terms.title}
                    onChange={(e) => updateField('terms', 'title', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label>Content</label>
                  <textarea
                    rows={8}
                    value={pageData.terms.content}
                    onChange={(e) => updateField('terms', 'content', e.target.value)}
                    className="input w-full"
                  />
                </div>
              </>
            )}

            {activePage === 'accessibility' && (
              <>
                <div>
                  <label>Title</label>
                  <input
                    value={pageData.accessibility.title}
                    onChange={(e) => updateField('accessibility', 'title', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label>Content</label>
                  <textarea
                    rows={8}
                    value={pageData.accessibility.content}
                    onChange={(e) => updateField('accessibility', 'content', e.target.value)}
                    className="input w-full"
                  />
                </div>
              </>
            )}

            {activePage === 'virtual-tour' && (
              <>
                <div>
                  <label>Title</label>
                  <input
                    value={pageData['virtual-tour'].title}
                    onChange={(e) => updateField('virtual-tour', 'title', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label>Embed URL (iframe src)</label>
                  <input
                    value={pageData['virtual-tour'].embedUrl}
                    onChange={(e) => updateField('virtual-tour', 'embedUrl', e.target.value)}
                    className="input w-full"
                  />
                </div>
                <div>
                  <label>Description</label>
                  <textarea
                    rows={3}
                    value={pageData['virtual-tour'].description}
                    onChange={(e) => updateField('virtual-tour', 'description', e.target.value)}
                    className="input w-full"
                  />
                </div>
              </>
            )}
          </div>
        )}

        <div className="mt-8 pt-6 border-t flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary flex items-center gap-2"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}