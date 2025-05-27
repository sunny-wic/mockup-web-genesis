
import React from 'react';

export const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-3xl font-bold">
              <span className="text-teal-500">M</span>
              <span className="text-gray-800">ed</span>
              <span className="text-teal-500">R</span>
              <span className="text-gray-800">eport</span>
            </div>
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
