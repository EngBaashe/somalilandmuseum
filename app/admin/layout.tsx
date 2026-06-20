'use client';

import { AuthProvider, useAuth } from '@/app/admin/context/AuthContext';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  FiHome, FiGrid, FiImage, FiCalendar, FiFileText, FiUsers, FiSettings,
  FiLogOut, FiMenu, FiUser, FiX, FiMic, FiBookOpen, FiList, FiChevronDown, FiChevronRight
} from 'react-icons/fi';
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import AdminLoading from './loading';

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, logout, isLoading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobileView, setIsMobileView] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(true);

  // Redirect unauthenticated users to login (except if already on login page)
  useEffect(() => {
    if (!isLoading && !user && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [user, isLoading, pathname, router]);

  const toggleSidebar = useCallback(() => {
    if (isMobileView) setSidebarOpen(prev => !prev);
  }, [isMobileView]);

  const closeSidebarOnMobile = useCallback(() => {
    if (isMobileView) setSidebarOpen(false);
  }, [isMobileView]);

  useEffect(() => {
    const checkScreen = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobileView(mobile);
      if (!mobile) setSidebarOpen(true);
      else setSidebarOpen(false);
    };
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('collectionsOpen');
    if (saved !== null) setCollectionsOpen(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('collectionsOpen', JSON.stringify(collectionsOpen));
  }, [collectionsOpen]);

  if (isLoading) return <AdminLoading />;
  if (pathname === '/admin/login') return <>{children}</>;
  if (!user) return <AdminLoading />; // Wait for redirect (prevents flashing fallback)

  const displayUser = user; // No fallback – user is guaranteed to exist
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile overlay */}
      {isMobileView && sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm"
          onClick={closeSidebarOnMobile}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative z-30 transform bg-white border-r border-gray-200 w-64 flex flex-col shadow-sm transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${!isMobileView ? 'md:translate-x-0' : ''}`}
      >
        <div className="p-4 border-b flex justify-between items-center">
          <Link href="/admin" onClick={closeSidebarOnMobile} className="flex items-center space-x-2">
            <div className="relative w-8 h-8">
              <Image src="/logo.png" alt="Somaliland Museum" fill className="object-contain" />
            </div>
            <span className="font-serif font-bold text-lg text-gray-800">Admin</span>
          </Link>
          {isMobileView && (
            <button onClick={toggleSidebar} className="text-gray-500 hover:text-gray-700" aria-label="Close sidebar">
              <FiX size={20} />
            </button>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto py-4 custom-scrollbar" aria-label="Admin navigation">
          <NavItem href="/admin" isActive={pathname === '/admin'} icon={<FiHome size={20} />} onClick={closeSidebarOnMobile}>
            Dashboard
          </NavItem>

          {/* Collections with submenu */}
          <div>
            <button
              onClick={() => setCollectionsOpen(!collectionsOpen)}
              className={`w-full flex items-center justify-between px-4 py-3 mx-2 rounded-lg transition-colors ${
                pathname.startsWith('/admin/collections') ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
              aria-expanded={collectionsOpen}
            >
              <div className="flex items-center">
                <FiGrid className={`mr-3 ${pathname.startsWith('/admin/collections') ? 'text-green-700' : 'text-gray-400'}`} size={20} />
                <span className="font-medium">Collections</span>
              </div>
              {collectionsOpen ? <FiChevronDown size={16} /> : <FiChevronRight size={16} />}
            </button>
            {collectionsOpen && (
              <div className="ml-8 space-y-1 mt-1">
                <NavSubItem
                  href="/admin/collections"
                  isActive={isActive('/admin/collections') && !pathname.includes('/oral-history') && !pathname.includes('/library')}
                  icon={<FiGrid size={16} />}
                  onClick={closeSidebarOnMobile}
                >
                  Artifacts
                </NavSubItem>
                <NavSubItem
                  href="/admin/collections/oral-history"
                  isActive={isActive('/admin/collections/oral-history')}
                  icon={<FiMic size={16} />}
                  onClick={closeSidebarOnMobile}
                >
                  Oral History
                </NavSubItem>
                <NavSubItem
                  href="/admin/collections/library"
                  isActive={isActive('/admin/collections/library')}
                  icon={<FiBookOpen size={16} />}
                  onClick={closeSidebarOnMobile}
                >
                  Library
                </NavSubItem>
              </div>
            )}
          </div>

          <NavItem href="/admin/media" isActive={isActive('/admin/media')} icon={<FiImage size={20} />} onClick={closeSidebarOnMobile}>
            Media
          </NavItem>
          <NavItem href="/admin/news-events" isActive={isActive('/admin/news-events')} icon={<FiCalendar size={20} />} onClick={closeSidebarOnMobile}>
            News & Events
          </NavItem>
          <NavItem href="/admin/pages" isActive={isActive('/admin/pages')} icon={<FiFileText size={20} />} onClick={closeSidebarOnMobile}>
            Pages
          </NavItem>
          <NavItem href="/admin/users" isActive={isActive('/admin/users')} icon={<FiUsers size={20} />} onClick={closeSidebarOnMobile}>
            Users & Roles
          </NavItem>
          <NavItem href="/admin/staff" isActive={isActive('/admin/staff')} icon={<FiUsers size={20} />} onClick={closeSidebarOnMobile}>
            Staff
          </NavItem>
          <NavItem href="/admin/logs" isActive={isActive('/admin/logs')} icon={<FiList size={20} />} onClick={closeSidebarOnMobile}>
            Audit Log
          </NavItem>
          <NavItem href="/admin/settings" isActive={isActive('/admin/settings')} icon={<FiSettings size={20} />} onClick={closeSidebarOnMobile}>
            Settings
          </NavItem>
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
              closeSidebarOnMobile();
            }}
            className="flex w-full items-center px-2 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
          >
            <FiLogOut className="mr-3" size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b h-16 px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isMobileView && (
              <button onClick={toggleSidebar} className="text-gray-600 hover:text-gray-900 p-1 rounded-md transition" aria-label="Open sidebar">
                <FiMenu size={24} />
              </button>
            )}
            <div className="md:hidden relative w-8 h-8">
              <Image src="/logo.png" alt="Logo" fill className="object-contain" />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center gap-2 hidden sm:flex">
              <span className="text-base md:text-lg font-bold text-gray-800 drop-shadow-md animate-pulse">
                Welcome back, {displayUser.name}
              </span>
              <FiUser className="w-5 h-5 text-gray-700 drop-shadow-sm" />
            </div>
            {/* <div className="relative w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
              <Image src="/avatar-placeholder.png" alt="Avatar" fill className="object-cover" />
            </div> */}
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

// Helper components (not hooks, safe to define after)
function NavItem({ href, isActive, icon, children, onClick }: any) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center px-4 py-3 mx-2 rounded-lg transition-colors ${
        isActive ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      <span className={`mr-3 ${isActive ? 'text-green-700' : 'text-gray-400'}`}>{icon}</span>
      <span className="font-medium">{children}</span>
    </Link>
  );
}

function NavSubItem({ href, isActive, icon, children, onClick }: any) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
        isActive ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      <span className={`mr-3 ${isActive ? 'text-green-700' : 'text-gray-400'}`}>{icon}</span>
      <span className="text-sm">{children}</span>
    </Link>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </AuthProvider>
  );
}