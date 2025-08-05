import React, { useState, useEffect } from 'react';
import { Phone, X } from 'lucide-react';

const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating CTA after scrolling 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 md:hidden">
      {!isMinimized ? (
        <div className="bg-blue-600 text-white p-4 rounded-lg shadow-lg max-w-xs">
          <button
            onClick={() => setIsMinimized(true)}
            className="absolute top-2 right-2 text-white/80 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="pr-6">
            <p className="text-sm font-medium mb-2">Tarvitsetko sähköasennuksia?</p>
            <a
              href="tel:0405060163"
              className="flex items-center justify-center space-x-2 bg-white text-blue-600 px-3 py-2 rounded font-medium text-sm hover:bg-gray-50 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Soita nyt</span>
            </a>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsMinimized(false)}
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        >
          <Phone className="h-6 w-6" />
        </button>
      )}
    </div>
  );
};

export default FloatingCTA;