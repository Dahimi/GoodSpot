import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-6 mt-8">
      <div className="max-w-md mx-auto px-4 text-center">
        <div className="flex justify-center items-center mb-4">
          <span className="text-green-600 font-bold text-xl">GoodSpot</span>
        </div>
        
        <p className="text-sm text-gray-600 mb-4">
          Making the world better, one good deed at a time
        </p>
        
        <div className="flex justify-center space-x-6 mb-4">
          <Link href="/" className="text-gray-500 hover:text-gray-700">
            Home
          </Link>
          <Link href="/app" className="text-gray-500 hover:text-gray-700">
            App
          </Link>
          <Link href="/privacy" className="text-gray-500 hover:text-gray-700">
            Privacy
          </Link>
        </div>
        
        <p className="text-xs text-gray-500">
          &copy; {new Date().getFullYear()} GoodSpot. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer; 