import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import References from './pages/References';
import Contact from './pages/Contact';
import CookieConsent from './components/CookieConsent';
import FloatingCTA from './components/FloatingCTA';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/palvelut" element={<Services />} />
            <Route path="/referenssit" element={<References />} />
            <Route path="/yhteystiedot" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <FloatingCTA />
        <CookieConsent />
      </div>
    </Router>
  );
}

export default App;