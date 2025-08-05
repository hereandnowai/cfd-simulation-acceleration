
import React from 'react';
import { BRAND_INFO } from '../constants';
import { Github, Linkedin, Instagram, X, Youtube, Book } from 'lucide-react';

const socialIcons = {
  blog: <Book size={20} />,
  linkedin: <Linkedin size={20} />,
  instagram: <Instagram size={20} />,
  github: <Github size={20} />,
  x: <X size={20} />,
  youtube: <Youtube size={20} />,
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-dark text-gray-400 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <h3 className="text-lg font-bold text-white">{BRAND_INFO.organizationShortName}</h3>
            <p className="italic text-primary">"{BRAND_INFO.slogan}"</p>
          </div>
          <div className="flex space-x-4 mb-4 md:mb-0">
            {Object.entries(BRAND_INFO.socialMedia).map(([key, value]) => (
              <a 
                key={key} 
                href={value} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label={key}
              >
                {socialIcons[key as keyof typeof socialIcons]}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-secondary mt-8 pt-4 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} {BRAND_INFO.organizationLongName}. All Rights Reserved.</p>
          <p>Developed by Sivakumar Pandian [ AI Products Engineering Team ]</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
