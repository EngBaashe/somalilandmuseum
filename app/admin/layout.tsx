'use client';

import { AuthProvider, useAuth } from '@/app/admin/context/AuthContext';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  FiHome, FiGrid, FiImage, FiCalendar, FiFileText, FiUsers, FiSettings,
  FiLogOut, FiMenu, FiX, FiChevronLeft, FiChevronDown, FiChevronRight,
  FiMic, FiBookOpen, FiList
} from 'react-icons/fi';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import AdminLoading from './loading';

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, logout, isLoading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(true);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const saved = localStorage.getItem('adminSidebarOpen');
    if (saved !== null) setSidebarOpen(JSON.parse(saved));
    const savedCollections = localStorage.getItem('collectionsOpen');
    if (savedCollections !== null) setCollectionsOpen(JSON.parse(savedCollections));
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    localStorage.setItem('adminSidebarOpen', JSON.stringify(sidebarOpen));
  }, [sidebarOpen]);

  useEffect(() => {
    localStorage.setItem('collectionsOpen', JSON.stringify(collectionsOpen));
  }, [collectionsOpen]);

  useEffect(() => {
    if (isMobile) setSidebarOpen(false);
  }, [isMobile]);

  const displayUser = user || { name: 'Demo User', role: 'super_admin' };

  if (isLoading) {
    return <AdminLoading />;
  }

// const start = Date.now();
// while (Date.now() - start < 5000) {}

  if (pathname === '/admin/login') return <>{children}</>;

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  const handleNavClick = () => {
    if (isMobile) setSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {isMobile && sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-black/50" onClick={handleNavClick} />
      )}

      <aside className={`fixed md:relative z-30 transform bg-white border-r border-gray-200 w-64 flex flex-col shadow-sm transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="p-4 border-b flex justify-between items-center">
          <Link href="/admin" onClick={handleNavClick} className="flex items-center space-x-2">
            <div className="relative w-8 h-8">
              <Image src="/logo.png" alt="Somaliland Museum" fill className="object-contain" />
            </div>
            <span className="font-serif font-bold text-lg text-gray-800">Admin</span>
          </Link>
          <button className="md:hidden text-gray-500 hover:text-gray-700" onClick={() => setSidebarOpen(false)}>
            <FiX size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          {/* Dashboard */}
          <Link
            href="/admin"
            onClick={handleNavClick}
            className={`flex items-center px-4 py-3 mx-2 rounded-lg transition-colors ${
              pathname === '/admin' ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FiHome className={`w-5 h-5 mr-3 ${pathname === '/admin' ? 'text-green-700' : 'text-gray-400'}`} />
            <span className="font-medium">Dashboard</span>
          </Link>

          {/* Collections with submenu */}
          <div>
            <button
              onClick={() => setCollectionsOpen(!collectionsOpen)}
              className={`w-full flex items-center justify-between px-4 py-3 mx-2 rounded-lg transition-colors ${pathname.startsWith('/admin/collections') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <div className="flex items-center">
                <FiGrid className={`w-5 h-5 mr-3 ${pathname.startsWith('/admin/collections') ? 'text-green-700' : 'text-gray-400'}`} />
                <span className="font-medium">Collections</span>
              </div>
              {collectionsOpen ? <FiChevronDown size={16} /> : <FiChevronRight size={16} />}
            </button>
            {collectionsOpen && (
              <div className="ml-8 space-y-1 mt-1">
                <Link href="/admin/collections" onClick={handleNavClick} className={`flex items-center px-4 py-2 rounded-lg transition-colors ${isActive('/admin/collections') && !pathname.includes('/admin/collections/oral-history') && !pathname.includes('/admin/collections/library') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <FiGrid className="w-4 h-4 mr-3" />
                  <span className="text-sm">Artifacts</span>
                </Link>
                <Link href="/admin/collections/oral-history" onClick={handleNavClick} className={`flex items-center px-4 py-2 rounded-lg transition-colors ${isActive('/admin/collections/oral-history') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <FiMic className="w-4 h-4 mr-3" />
                  <span className="text-sm">Oral History</span>
                </Link>
                <Link href="/admin/collections/library" onClick={handleNavClick} className={`flex items-center px-4 py-2 rounded-lg transition-colors ${isActive('/admin/collections/library') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <FiBookOpen className="w-4 h-4 mr-3" />
                  <span className="text-sm">Library</span>
                </Link>
              </div>
            )}
          </div>

          {/* Media */}
          <Link href="/admin/media" onClick={handleNavClick} className={`flex items-center px-4 py-3 mx-2 rounded-lg transition-colors ${isActive('/admin/media') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}>
            <FiImage className={`w-5 h-5 mr-3 ${isActive('/admin/media') ? 'text-green-700' : 'text-gray-400'}`} />
            <span className="font-medium">Media</span>
          </Link>

          {/* News & Events */}
          <Link href="/admin/news-events" onClick={handleNavClick} className={`flex items-center px-4 py-3 mx-2 rounded-lg transition-colors ${isActive('/admin/news-events') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}>
            <FiCalendar className={`w-5 h-5 mr-3 ${isActive('/admin/news-events') ? 'text-green-700' : 'text-gray-400'}`} />
            <span className="font-medium">News & Events</span>
          </Link>

          {/* Pages */}
          <Link href="/admin/pages" onClick={handleNavClick} className={`flex items-center px-4 py-3 mx-2 rounded-lg transition-colors ${isActive('/admin/pages') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}>
            <FiFileText className={`w-5 h-5 mr-3 ${isActive('/admin/pages') ? 'text-green-700' : 'text-gray-400'}`} />
            <span className="font-medium">Pages</span>
          </Link>

          {/* Users & Roles */}
          <Link href="/admin/users" onClick={handleNavClick} className={`flex items-center px-4 py-3 mx-2 rounded-lg transition-colors ${isActive('/admin/users') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}>
            <FiUsers className={`w-5 h-5 mr-3 ${isActive('/admin/users') ? 'text-green-700' : 'text-gray-400'}`} />
            <span className="font-medium">Users & Roles</span>
          </Link>

          <Link href="/admin/staff" onClick={handleNavClick} className={`flex items-center px-4 py-3 mx-2 rounded-lg transition-colors ${isActive('/admin/staff') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}>
  <FiUsers className={`w-5 h-5 mr-3 ${isActive('/admin/staff') ? 'text-green-700' : 'text-gray-400'}`} />
  <span className="font-medium">Staff</span>
</Link>

          {/* Audit Log */}
          <Link href="/admin/logs" onClick={handleNavClick} className={`flex items-center px-4 py-3 mx-2 rounded-lg transition-colors ${isActive('/admin/logs') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}>
            <FiList className={`w-5 h-5 mr-3 ${isActive('/admin/logs') ? 'text-green-700' : 'text-gray-400'}`} />
            <span className="font-medium">Audit Log</span>
          </Link>

          {/* Settings */}
          <Link href="/admin/settings" onClick={handleNavClick} className={`flex items-center px-4 py-3 mx-2 rounded-lg transition-colors ${isActive('/admin/settings') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}>
            <FiSettings className={`w-5 h-5 mr-3 ${isActive('/admin/settings') ? 'text-green-700' : 'text-gray-400'}`} />
            <span className="font-medium">Settings</span>
          </Link>
        </nav>

        <div className="p-4 border-t">
          <div className="flex items-center mb-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center mr-3">
              <span className="text-sm font-semibold">{displayUser.name.charAt(0)}</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{displayUser.name}</p>
              <p className="text-xs text-gray-500 capitalize">{displayUser.role.replace('_', ' ')}</p>
            </div>
          </div>
          <button
            onClick={() => {
              if (user) logout();
              else router.push('/admin/login');
              handleNavClick();
            }}
            className="flex w-full items-center px-2 py-2 text-red-600 hover:bg-red-50 rounded-lg"
          >
            <FiLogOut className="mr-3" size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b h-16 px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-600 hover:text-gray-900 p-1 rounded-md transition-colors">
              {sidebarOpen ? <FiChevronLeft size={22} /> : <FiMenu size={22} />}
            </button>
            <div className="md:hidden relative w-8 h-8">
              <Image src="/logo.png" alt="Logo" fill className="object-contain" />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-500 hidden sm:block">Welcome back, {displayUser.name}</span>
            <div className="relative w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
              <Image src="/avatar-placeholder.png" alt="Avatar" fill className="object-cover" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="p-4 md:p-6">{children}</div>
          <footer className="border-t border-gray-200 bg-white py-3 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} Somaliland National Museum Admin Panel. All rights reserved.
          </footer>
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </AuthProvider>
  );
}