import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, MapPin, CarFront } from 'lucide-react';
import { NAV_ITEMS, CITIES } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu on route change
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-slate-200 font-sans selection:bg-brand-500 selection:text-white">
      {/* Top Bar - Contact Info */}
      <div className="bg-brand-500 text-dark-950 py-1.5 px-4 text-xs font-semibold md:text-sm tracking-wide hidden sm:block">
        <div className="container mx-auto flex justify-between items-center">
          <span className="flex items-center gap-2">
            <MapPin size={14} /> Dé rijschool voor Den Haag, Delft, Rijswijk & Zoetermeer
          </span>
          <div className="flex gap-6">
            <a href="tel:+31701234567" className="hover:opacity-80 flex items-center gap-1.5">
              <Phone size={14} /> 070 123 45 67
            </a>
            <a href="https://wa.me/31612345678" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 flex items-center gap-1.5">
              <MessageCircle size={14} /> WhatsApp Ons
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-dark-950/90 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent py-5'
        } ${!isScrolled && 'sm:top-8'}`} // Adjust top based on topbar visibility
      >
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Logo */}
          <NavLink to="/" className="text-2xl font-bold tracking-tighter text-white uppercase flex items-center gap-2 group">
             <div className="w-10 h-10 bg-brand-500 rounded-lg flex items-center justify-center text-dark-950 transform group-hover:scale-110 transition-transform shadow-lg shadow-brand-500/20">
               <CarFront size={24} strokeWidth={2.5} />
             </div>
             <span>Driving<span className="text-brand-500">School</span></span>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-brand-500 ${
                    isActive ? 'text-brand-500' : 'text-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className="bg-brand-500 text-dark-950 px-5 py-2 rounded font-bold text-sm hover:bg-brand-400 transition-colors transform hover:-translate-y-0.5 shadow-lg shadow-brand-500/20"
            >
              Proefles Aanvragen
            </NavLink>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-dark-950 pt-24 px-6 lg:hidden overflow-y-auto">
          <nav className="flex flex-col gap-6 text-center">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-xl font-medium transition-colors ${
                    isActive ? 'text-brand-500' : 'text-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <hr className="border-white/10 my-2" />
            <a href="tel:+31701234567" className="flex items-center justify-center gap-2 text-slate-300 py-2">
              <Phone size={20} className="text-brand-500" /> 070 123 45 67
            </a>
            <NavLink
              to="/contact"
              className="bg-brand-500 text-dark-950 px-6 py-4 rounded font-bold text-lg mt-4 shadow-xl shadow-brand-500/20"
            >
              Gratis Proefles Plannen
            </NavLink>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow pt-20 sm:pt-28">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-dark-900 border-t border-white/5 pt-16 pb-8">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-2xl font-bold tracking-tighter text-white uppercase flex items-center gap-2 mb-4">
                 <div className="w-8 h-8 bg-brand-500 rounded-md flex items-center justify-center text-dark-950">
                   <CarFront size={18} strokeWidth={2.5} />
                 </div>
                 <span>Driving<span className="text-brand-500">School</span></span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Al 25 jaar dé rijschool van Den Haag en omstreken. Kwaliteit, structuur en persoonlijke aandacht staan centraal.
              </p>
              <div className="flex gap-4">
                {/* Social Placeholders */}
                <div className="w-8 h-8 bg-white/5 rounded flex items-center justify-center hover:bg-brand-500 hover:text-dark-950 transition-colors cursor-pointer">IG</div>
                <div className="w-8 h-8 bg-white/5 rounded flex items-center justify-center hover:bg-brand-500 hover:text-dark-950 transition-colors cursor-pointer">FB</div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Snel naar</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><NavLink to="/rijlessen" className="hover:text-brand-500 transition-colors">Rijlessen</NavLink></li>
                <li><NavLink to="/spoed" className="hover:text-brand-500 transition-colors">Spoedcursus</NavLink></li>
                <li><NavLink to="/theorie" className="hover:text-brand-500 transition-colors">Theoriecursus</NavLink></li>
                <li><NavLink to="/tarieven" className="hover:text-brand-500 transition-colors">Tarieven & Pakketten</NavLink></li>
                <li><NavLink to="/elite-club" className="hover:text-brand-500 transition-colors">Geslaagden</NavLink></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Regio's</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                {CITIES.map(city => (
                  <li key={city}><span className="hover:text-brand-500 transition-colors cursor-pointer">Rijschool {city}</span></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Contact</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-start gap-3">
                  <MapPin className="text-brand-500 shrink-0" size={18} />
                  <span>Hoofdstraat 1<br/>2500 AA Den Haag</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-brand-500 shrink-0" size={18} />
                  <a href="tel:0701234567" className="hover:text-white">070 123 45 67</a>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="text-brand-500 shrink-0" size={18} />
                  <a href="https://wa.me/31612345678" className="hover:text-white">06 123 45 678</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Driving School. Alle rechten voorbehouden.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <span className="hover:text-slate-300 cursor-pointer">Privacybeleid</span>
              <span className="hover:text-slate-300 cursor-pointer">Algemene Voorwaarden</span>
              <span className="hover:text-slate-300 cursor-pointer">CBR Registratie</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-dark-900 border-t border-white/10 p-3 md:hidden z-40 flex gap-3">
        <a href="https://wa.me/31612345678" className="flex-1 bg-green-600 text-white py-3 px-4 rounded font-bold text-center flex items-center justify-center gap-2">
          <MessageCircle size={18} /> WhatsApp
        </a>
        <NavLink to="/contact" className="flex-1 bg-brand-500 text-dark-950 py-3 px-4 rounded font-bold text-center flex items-center justify-center gap-2">
           <CarFront size={18} /> Proefles
        </NavLink>
      </div>
    </div>
  );
};

export default Layout;