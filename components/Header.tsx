
import React from 'react';

interface HeaderProps {
  title: string;
  onBack?: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onBack }) => {
  return (
    <header className="bg-white shadow-md p-4 flex items-center z-10 sticky top-0">
      {onBack && (
        <button onClick={onBack} className="mr-4 text-gray-600 hover:text-gray-900">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}
      <div className="flex items-center">
        {!onBack && (
             <img src="/assets/images/icon-192x192.png" alt="Logo" className="w-10 h-10 rounded-full mr-3"/>
        )}
        <h1 className="text-xl font-bold text-gray-800">{title}</h1>
      </div>
    </header>
  );
};

export default Header;
