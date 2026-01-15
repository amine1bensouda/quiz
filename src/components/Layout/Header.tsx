'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { SITE_NAME } from '@/lib/constants';
import { getCurrentUser } from '@/lib/auth';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [user, setUser] = useState<any>(null);
  const pathname = usePathname();

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname === path || pathname?.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 backdrop-blur-xl bg-white/95 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link 
            href="/" 
            className="flex items-center gap-3 group animate-fade-in"
          >
            <div className="relative">
              {logoError ? (
                <div className="w-14 h-14 bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110 border-2 border-gray-800">
                  <span className="text-white font-bold text-xl">M</span>
                </div>
              ) : (
                <div className="w-14 h-14 relative rounded-2xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110 bg-white border-2 border-gray-200 p-2">
                  <Image
                    src="/logo_maths.svg"
                    alt={`Logo ${SITE_NAME}`}
                    width={56}
                    height={56}
                    className="object-contain w-full h-full"
                    priority
                    onError={() => setLogoError(true)}
                  />
                </div>
              )}
              <div className="absolute -inset-1 bg-gradient-to-r from-gray-800 via-black to-gray-800 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300"></div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-black to-gray-900 bg-clip-text text-transparent tracking-tight">{SITE_NAME}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 relative group border border-transparent hover:border-gray-300 ${
                isActive('/') 
                  ? 'text-black font-bold bg-gray-100' 
                  : 'text-gray-700 hover:text-black hover:bg-gray-100'
              }`}
            >
              Home
              {isActive('/') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-gray-900 to-black"></span>
              )}
              {!isActive('/') && (
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gray-900 to-black group-hover:w-full transition-all duration-300"></span>
              )}
            </Link>
            <Link
              href="/about-us"
              className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 relative group border border-transparent hover:border-gray-300 ${
                isActive('/about-us') 
                  ? 'text-black font-bold bg-gray-100' 
                  : 'text-gray-700 hover:text-black hover:bg-gray-100'
              }`}
            >
              About Us
              {isActive('/about-us') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-gray-900 to-black"></span>
              )}
              {!isActive('/about-us') && (
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gray-900 to-black group-hover:w-full transition-all duration-300"></span>
              )}
            </Link>
            <Link
              href="/contact-us"
              className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 relative group border border-transparent hover:border-gray-300 ${
                isActive('/contact-us') 
                  ? 'text-black font-bold bg-gray-100' 
                  : 'text-gray-700 hover:text-black hover:bg-gray-100'
              }`}
            >
              Contact Us
              {isActive('/contact-us') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-gray-900 to-black"></span>
              )}
              {!isActive('/contact-us') && (
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gray-900 to-black group-hover:w-full transition-all duration-300"></span>
              )}
            </Link>
            <Link
              href="/blogs"
              className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 relative group border border-transparent hover:border-gray-300 ${
                isActive('/blogs') 
                  ? 'text-black font-bold bg-gray-100' 
                  : 'text-gray-700 hover:text-black hover:bg-gray-100'
              }`}
            >
              Blogs
              {isActive('/blogs') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-gray-900 to-black"></span>
              )}
              {!isActive('/blogs') && (
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gray-900 to-black group-hover:w-full transition-all duration-300"></span>
              )}
            </Link>
          </nav>

          {/* User menu */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <Link
                href="/dashboard"
                className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
                  isActive('/dashboard') 
                    ? 'bg-gray-900 text-white' 
                    : 'bg-gray-900 text-white hover:bg-black'
                }`}
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-5 py-2.5 rounded-xl text-gray-700 hover:text-black font-semibold transition-all duration-300 hover:bg-gray-100 relative group border border-transparent hover:border-gray-300"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 bg-gray-900 text-white hover:bg-black"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Menu mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-black rounded-xl hover:bg-gray-100 transition-all duration-200 border border-gray-200 hover:border-gray-300"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Menu mobile déroulant */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 animate-slide-in border-t border-gray-200 pt-4">
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 border border-transparent hover:border-gray-300 ${
                  isActive('/') 
                    ? 'text-black font-bold bg-gray-100' 
                    : 'text-gray-700 hover:text-black hover:bg-gray-100'
                }`}
              >
                Home
              </Link>
              <Link
                href="/about-us"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 border border-transparent hover:border-gray-300 ${
                  isActive('/about-us') 
                    ? 'text-black font-bold bg-gray-100' 
                    : 'text-gray-700 hover:text-black hover:bg-gray-100'
                }`}
              >
                About Us
              </Link>
              <Link
                href="/contact-us"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 border border-transparent hover:border-gray-300 ${
                  isActive('/contact-us') 
                    ? 'text-black font-bold bg-gray-100' 
                    : 'text-gray-700 hover:text-black hover:bg-gray-100'
                }`}
              >
                Contact Us
              </Link>
              <Link
                href="/blogs"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 border border-transparent hover:border-gray-300 ${
                  isActive('/blogs') 
                    ? 'text-black font-bold bg-gray-100' 
                    : 'text-gray-700 hover:text-black hover:bg-gray-100'
                }`}
              >
                Blogs
              </Link>
              <div className="border-t border-gray-200 my-2"></div>
              <Link
                href="/quiz"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 border border-transparent hover:border-gray-300 ${
                  isActive('/quiz') 
                    ? 'text-black font-bold bg-gray-100' 
                    : 'text-gray-700 hover:text-black hover:bg-gray-100'
                }`}
              >
                All Quizzes
              </Link>
              <Link
                href="/categorie"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 border border-transparent hover:border-gray-300 ${
                  isActive('/categorie') 
                    ? 'text-black font-bold bg-gray-100' 
                    : 'text-gray-700 hover:text-black hover:bg-gray-100'
                }`}
              >
                Categories
              </Link>
              <Link
                href="/a-propos"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 border border-transparent hover:border-gray-300 ${
                  isActive('/a-propos') 
                    ? 'text-black font-bold bg-gray-100' 
                    : 'text-gray-700 hover:text-black hover:bg-gray-100'
                }`}
              >
                About
              </Link>
              <div className="border-t border-gray-200 my-2"></div>
              {user ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 border border-transparent hover:border-gray-300 ${
                    isActive('/dashboard') 
                      ? 'text-black font-bold bg-gray-100' 
                      : 'text-gray-700 hover:text-black hover:bg-gray-100'
                  }`}
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 rounded-xl text-gray-700 hover:text-black hover:bg-gray-100 font-semibold transition-all duration-200 border border-transparent hover:border-gray-300"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 rounded-xl bg-gray-900 text-white hover:bg-black font-semibold transition-all duration-200"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

