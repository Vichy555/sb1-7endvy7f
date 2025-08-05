import React from 'react';
import { Phone, Mail, MapPin, Clock, Zap } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold">EKONSÄHKÖ</div>
                <div className="text-gray-300">Esko Nevalainen</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Luotettava sähköalan ammattilainen Mikkelissä. Palvelemme yksityisasiakkaita ja 
              yrityksiä yli 10 vuoden kokemuksella. Laadukasta työtä kilpailukykyiseen hintaan.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Yhteystiedot</h3>
            <div className="space-y-3">
              <a href="tel:0405060163" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors">
                <Phone className="h-4 w-4" />
                <span>040 506 0163</span>
              </a>
              <a href="mailto:esko.nevalainen@gmail.com" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors">
                <Mail className="h-4 w-4" />
                <span>esko.nevalainen@gmail.com</span>
              </a>
              <div className="flex items-start space-x-2 text-gray-300">
                <MapPin className="h-4 w-4 mt-1" />
                <span>Pitkäjärvenkatu 21<br />50130 Mikkeli</span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Aukioloajat</h3>
            <div className="flex items-start space-x-2 text-gray-300">
              <Clock className="h-4 w-4 mt-1" />
              <div>
                <div>Ma - Pe: 8:00 - 17:00</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} EKONSÄHKÖ Esko Nevalainen. Kaikki oikeudet pidätetään.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;