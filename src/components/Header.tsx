
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Header = () => {
  const location = useLocation();
  
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-3xl font-bold">
              <span className="text-teal-500">M</span>
              <span className="text-gray-800">ed</span>
              <span className="text-teal-500">R</span>
              <span className="text-gray-800">eport</span>
            </Link>
            
            <nav className="hidden md:flex space-x-6">
              <Link 
                to="/" 
                className={`text-lg font-medium transition-colors ${
                  location.pathname === '/' 
                    ? 'text-teal-600' 
                    : 'text-gray-700 hover:text-teal-600'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/pricing" 
                className={`text-lg font-medium transition-colors ${
                  location.pathname === '/pricing' 
                    ? 'text-teal-600' 
                    : 'text-gray-700 hover:text-teal-600'
                }`}
              >
                Pricing
              </Link>
              <Link
                to="/ourStory"
                className={`text-lg font-medium transition-colors ${
                  location.pathname === '/ourStory'
                    ? 'text-teal-600'
                    : 'text-gray-700 hover:text-teal-600'
                }`}
              >
                Our Story
              </Link>
              <Link
                to="/contact"
                className={`text-lg font-medium transition-colors ${
                  location.pathname === '/contact'
                    ? 'text-teal-600'
                    : 'text-gray-700 hover:text-teal-600'
                }`}
              >
                Contact
              </Link>
            </nav>
          </div>
          
          <div className="hidden md:block">
            <p className="text-lg italic text-gray-600">
              Weniger Tippen. Mehr Behandeln.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
