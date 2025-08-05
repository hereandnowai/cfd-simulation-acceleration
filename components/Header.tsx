
import React from 'react';
import { BRAND_INFO } from '../constants';

interface HeaderProps {
  onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
  return (
    <header className="bg-secondary-dark shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <img 
            src={BRAND_INFO.logo.title} 
            alt={`${BRAND_INFO.organizationShortName} Logo`} 
            className="h-12 mr-4 cursor-pointer"
            onClick={onLogoClick}
          />
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-400 hidden sm:block">CFD AI Accelerator</span>
          <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center ring-2 ring-primary">
            <span className="font-bold text-primary">U</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
