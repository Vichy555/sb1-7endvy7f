import React from 'react';
import { Phone, ArrowRight, Star, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const References: React.FC = () => {
  const stats = [
    { number: '150+', label: 'Tyytyväistä asiakasta' },
    { number: '10+', label: 'Vuotta kokemusta' },
    { number: '200+', label: 'Valmistunutta projektia' },
    { number: '100%', label: 'Projekteista ajallaan' }
  ];

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Referenssejä
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Tutustu joihinkin viimeaikaisiin projekteihimme ja katso, mitä asiakkaamme 
              sanovat työstämme. Laatu ja asiakastyytyväisyys ovat meille tärkeimpiä.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-700 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional References CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Haluatko nähdä referenssejä?
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Meillä on lukuisia onnistuneita projekteja takana. Ota yhteyttä, 
            niin kerromme mielellään lisää ja näytämme sopivia referenssejä projektillesi.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/yhteystiedot"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
            >
              Kysy lisää referenssejä
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a
              href="tel:0405060163"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors inline-flex items-center justify-center border-2 border-blue-600"
            >
              <Phone className="mr-2 h-5 w-5" />
              Soita 040 506 0163
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default References;