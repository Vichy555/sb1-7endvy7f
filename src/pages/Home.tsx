import React from 'react';
import { Phone, CheckCircle, Star, ArrowRight, Zap, Wifi, ShoppingCart, Wrench, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const services = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Sähköurakointi ja saneeraukset',
      description: 'Kodit, liikehuoneistot, mökit ja muut kiinteistöt'
    },
    {
      icon: <Wifi className="h-8 w-8" />,
      title: 'ATK- ja antenniasennukset',
      description: 'Verkkopistokkeet, datakaapelointi, antennijärjestelmät'
    },
    {
      icon: <ShoppingCart className="h-8 w-8" />,
      title: 'Sähkötarvikkeiden myynti',
      description: 'Myynti ja toimitus pienasiakkaille'
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: 'Huolto- ja korjaustyöt',
      description: 'Vikatilanteet, häiriöselvitykset, päivystys'
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: 'Sähkösuunnittelu',
      description: 'Pienkohteiden suunnittelu urakan yhteydessä'
    }
  ];

  const benefits = [
    'Yli 10 vuoden kokemus alalla',
    'Paikallinen ja joustava palvelu',
    'Kilpailukykyiset hinnat',
    'Asiakaslähtöinen lähestymistapa'
  ];

  const testimonials = [
    {
      name: 'Marja Virtanen',
      location: 'Mikkeli',
      text: 'Esko teki meille koko talon sähköistyksen uusiksi. Työ oli huolellisesti tehty ja aikataulussa. Suosittelen lämpimästi!',
      rating: 5
    },
    {
      name: 'Petri Korhonen',
      location: 'Anttola',
      text: 'Nopea ja luotettava palvelu. ATK-kaapelointi ja pistorasiat asennettiin ammattitaidolla. Kiitos hyvästä työstä!',
      rating: 5
    },
    {
      name: 'Liisa Hakkarainen',
      location: 'Mikkeli',
      text: 'Sähkövika korjattiin samana päivänä kun otimme yhteyttä. Ystävällistä ja asiantuntevaa palvelua.',
      rating: 5
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center fade-in">
            <h1 className="hero-title text-4xl md:text-6xl font-bold mb-6">
              Sähkötyöt Mikkelissä – <br />
              <span className="text-blue-200">Tehokkaasti ja luotettavasti</span>
            </h1>
            <p className="hero-subtitle text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              EKONSÄHKÖ tarjoaa sähköasennukset, korjaukset ja suunnittelut 
              yli 10 vuoden kokemuksella.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              <Link
                to="/yhteystiedot"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
              >
                Pyydä tarjous
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <a
                href="tel:0405060163"
                className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-800 transition-colors inline-flex items-center justify-center border-2 border-blue-600"
              >
                <Phone className="mr-2 h-5 w-5" />
                Soita 040 506 0163
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 slide-in-left">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Luotettava sähköalan ammattilainen
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              EKONSÄHKÖ Esko Nevalainen on Mikkelissä toimiva sähköalan ammattilainen. 
              Palvelemme sekä yksityisasiakkaita että yrityksiä nopeasti ja joustavasti. 
              Meiltä saat laadukasta työtä kilpailukykyiseen hintaan.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Palvelumme
            </h2>
            <p className="text-xl text-gray-700">
              Tarjoamme kattavat sähköalan palvelut Mikkelin alueella
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg card-hover border border-gray-100"
              >
                <div className="text-blue-600 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-700 mb-4">
                  {service.description}
                </p>
                <Link
                  to="/palvelut"
                  className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
                >
                  Lue lisää
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Miksi valita meidät?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="text-center fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <p className="text-lg font-medium text-gray-900">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Mitä asiakkaamme sanovat
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div className="text-sm">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ota yhteyttä jo tänään – vastaamme nopeasti!
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Varaa aika jo tänään – kalenteri täyttyy nopeasti. 
            Ilmainen tarjouspyyntö ja vastaamme yleensä saman päivän aikana.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/yhteystiedot"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
            >
              Lähetä tarjouspyyntö
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a
              href="tel:0405060163"
              className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-800 transition-colors inline-flex items-center justify-center border-2 border-blue-500"
            >
              <Phone className="mr-2 h-5 w-5" />
              040 506 0163
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;