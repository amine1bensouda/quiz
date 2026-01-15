import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-50 via-white to-gray-50 text-gray-700 mt-20 relative overflow-hidden border-t border-gray-200">
      {/* Effet de fond décoratif */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gray-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-200 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* À propos */}
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-lg flex items-center justify-center shadow-lg border border-gray-800">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <h3 className="text-gray-900 font-bold text-lg bg-gradient-to-r from-gray-900 to-black bg-clip-text text-transparent">{SITE_NAME}</h3>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Test your knowledge with our interactive mathematics quizzes. 
              Learn while having fun!
            </p>
          </div>

          {/* Navigation */}
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h4 className="text-gray-900 font-semibold mb-4 text-lg">Navigation</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  href="/" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group text-gray-600"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/about-us" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group text-gray-600"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact-us" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group text-gray-600"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link 
                  href="/blogs" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group text-gray-600"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Blogs
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Quizzes */}
          <div className="animate-fade-in" style={{ animationDelay: '0.15s' }}>
            <h4 className="text-gray-900 font-semibold mb-4 text-lg">Quizzes</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  href="/quiz" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group text-gray-600"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  All Quizzes
                </Link>
              </li>
              <li>
                <Link 
                  href="/categorie" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group text-gray-600"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Categories
                </Link>
              </li>
              <li>
                <Link 
                  href="/a-propos" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group text-gray-600"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-gray-900 font-semibold mb-4 text-lg">Categories</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  href="/categorie/histoire" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  History
                </Link>
              </li>
              <li>
                <Link 
                  href="/categorie/geographie" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Geography
                </Link>
              </li>
              <li>
                <Link 
                  href="/categorie/science" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Science
                </Link>
              </li>
              <li>
                <Link 
                  href="/categorie/culture-generale" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  General Knowledge
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Information */}
          <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h4 className="text-gray-900 font-semibold mb-4 text-lg">Information</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link 
                  href="/terms-of-service" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link 
                  href="/privacy-policy" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact-us" 
                  className="hover:text-black transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-600">
            © {currentYear} <span className="bg-gradient-to-r from-gray-900 to-black bg-clip-text text-transparent font-semibold">{SITE_NAME}</span>. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Made with <span className="text-gray-900">❤️</span> for quiz enthusiasts
          </p>
        </div>
      </div>
    </footer>
  );
}

