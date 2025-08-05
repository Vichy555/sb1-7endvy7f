import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if consent has been given
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 z-50">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm">
            Käytämme evästeitä parantaaksemme sivuston toimivuutta ja käyttökokemusta. 
            Jatkamalla sivuston käyttöä hyväksyt evästeiden käytön.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={declineCookies}
            className="text-sm px-4 py-2 text-gray-300 hover:text-white transition-colors"
          >
            Kieltäydy
          </button>
          <button
            onClick={acceptCookies}
            className="text-sm px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors"
          >
            Hyväksy
          </button>
          <button
            onClick={declineCookies}
            className="text-gray-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;