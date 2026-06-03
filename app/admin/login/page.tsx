'use client';

import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get('from') || '/admin';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    // Mock login for UI demo – replace with real auth later
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      router.push(from);
    } else {
      setError('Invalid email or password. Use admin@museum.so / password');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Decorative background pattern (optional) */}
      <div className="absolute inset-0 star-pattern opacity-20 pointer-events-none" />

      <div className="w-full max-w-md sm:max-w-lg md:max-w-md lg:max-w-lg">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
          {/* Header with museum logo */}
          <div className="bg-white px-6 py-8 sm:px-8 sm:pt-10 sm:pb-6 text-center border-b border-gray-100">
            <div className="flex justify-center mb-4">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gray-50 p-2 shadow-sm flex items-center justify-center overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="Somaliland Museum Logo"
                  width={80}
                  height={80}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">
              Admin Portal
            </h2>
            <p className="text-gray-500 text-sm sm:text-base mt-1">
              Sign in to manage the museum
            </p>
          </div>

          {/* Form */}
          <div className="px-6 py-6 sm:px-8 sm:py-8">
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-600 text-red-700 px-4 py-3 rounded-md text-sm flex items-start">
                  <span className="flex-1">{error}</span>
                  <button
                    type="button"
                    onClick={() => setError('')}
                    className="text-red-500 hover:text-red-700 ml-2"
                  >
                    ✕
                  </button>
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                  placeholder="admin@museum.so"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input w-full focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center py-3 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  'Sign in'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href="/"
                className="text-sm text-green-700 hover:text-green-800 transition-colors inline-flex items-center gap-1"
              >
                ← Back to museum website
              </Link>
            </div>

            {/* Demo credentials hint (only for UI development) */}
            <div className="mt-8 pt-4 border-t border-gray-100 text-center">
              <p className="text-xs text-gray-400">
                Demo: admin@museum.so / password
              </p>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Protected by museum security protocols
        </p>
      </div>
    </div>
  );
}