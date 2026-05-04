import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/', label: 'Accueil' },
    { to: '/chambres', label: 'Chambres' },
    { to: '/activites', label: 'Activités' },
    { to: '/decouvrir', label: 'Découvrir' },
    { to: '/galerie', label: 'Galerie' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white font-bold shadow-lg">
            3P
          </div>
          <div className="flex flex-col leading-tight">
            <span className={`font-bold text-lg ${scrolled || open ? 'text-emerald-800' : 'text-white drop-shadow'}`}>
              3P Guest House
            </span>
            <span className={`text-xs ${scrolled || open ? 'text-stone-500' : 'text-white/80'}`}>
              Ambalavao, Madagascar
            </span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-emerald-600'
                    : scrolled
                    ? 'text-stone-700 hover:text-emerald-600'
                    : 'text-white hover:text-emerald-200 drop-shadow'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/reservation"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            Réserver
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 rounded-lg ${scrolled || open ? 'text-stone-800' : 'text-white'}`}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-white border-t border-stone-200 px-4 py-4 space-y-2 shadow-lg">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-emerald-50 text-emerald-700' : 'text-stone-700 hover:bg-stone-50'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/reservation"
            onClick={() => setOpen(false)}
            className="block text-center bg-emerald-600 text-white px-4 py-3 rounded-lg font-semibold"
          >
            Réserver
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
