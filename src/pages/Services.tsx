import React from 'react';
import { Phone, ArrowRight, Zap, Wifi, ShoppingCart, Wrench, FileText, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Zap className="h-12 w-12" />,
      title: 'Sähköurakointi ja saneeraukset',
      description: 'Kokonaisvaltaiset sähköistysratkaisut kodeille ja yrityksille',
      features: [
        'Uudisrakennusten sähköistykset',
        'Kiinteistöjen sähköpääkeskusten uusinta',
        'Vanhan sähköistyksen saneeraus',
        'Liikehuoneistojen sähkötyöt',
        'Mökkien ja vapaa-ajan asuntojen sähköistys',
        'Ulkovalaistus ja pistorasiat'
      ],
      image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      icon: <Wifi className="h-12 w-12" />,
      title: 'ATK- ja antenniasennukset',
      description: 'Modernit tietoliikenne- ja antenni-asennukset',
      features: [
        'Tietoverkon rakentaminen ja kaapelointi',
        'Ethernet-pistokkeiden asennus',
        'WLAN-verkon suunnittelu ja asennus',
        'Antenni-asennukset ja -korjaukset',
        'Kaapeli-TV:n ja digiboksin kytkennät',
        'Kotiteatterin audiovisuaalinen kaapelointi'
      ],
      image: 'https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      icon: <ShoppingCart className="h-12 w-12" />,
      title: 'Sähkötarvikkeiden myynti',
      description: 'Laadukkaat sähkötarvikkeet suoraan ammattilaiselta',
      features: [
        'Sähköjohdot ja kaapelit',
        'Pistorasiat ja kytkimet',
        'Valaisimien myynti ja asennus',
        'Sähkökeskukset ja automaatit',
        'Vikavirtasuojat ja jännitteenalentajat',
        'Neuvonta ja suositukset'
      ],
      image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      icon: <Wrench className="h-12 w-12" />,
      title: 'Huolto- ja korjaustyöt',
      description: 'Nopea apu sähköongelmiin ja häiriötilanteisiin',
      features: [
        'Sähkövikojen selvittäminen ja korjaus',
        'Sulakkeiden ja automaattien vaihto',
        'Pistorasioiden ja kytkimien korjaus',
        'Valaisimien korjaus ja huolto',
        'Häiriöselvitykset',
        '24/7 hätäapu tarpeen mukaan'
      ],
      image: 'https://images.pexels.com/photos/298864/pexels-photo-298864.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      icon: <FileText className="h-12 w-12" />,
      title: 'Sähkösuunnittelu',
      description: 'Ammattitaitoista suunnittelua pienemmille kohteille',
      features: [
        'Pienkohteiden sähkösuunnittelu',
        'Sähköpiirustukset ja kaaviot',
        'Materiaalilistat ja kustannusarviot',
        'Lupahakemusten laatiminen',
        'Käyttöönottotarkastukset',
        'Turvallisuusasiakirjat'
      ],
      image: 'https://images.pexels.com/photos/8092/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=500'
    }
  ];

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Sähköpalvelumme
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Kattavat sähköalan palvelut yksityisasiakkaille ja yrityksille Mikkelin alueella. 
              Laadukasta työtä yli 10 vuoden kokemuksella.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } items-center gap-12`}
              >
                {/* Image */}
                <div className="flex-1">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="text-blue-600 mb-4">
                    {service.icon}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-700 mb-6">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/yhteystiedot"
                    className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Pyydä tarjous
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Tarvitsetko apua sähköasioissa?
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Ota yhteyttä jo tänään ilmaiseen tarjouspyyntöön. 
            Vastaamme yleensä jo saman päivän aikana!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/yhteystiedot"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
            >
              Lähetä tarjouspyyntö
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

export default Services;