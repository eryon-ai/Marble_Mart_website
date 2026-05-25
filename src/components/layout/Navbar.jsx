import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import MobileNav from './MobileNav';

/**
 * Sticky transparent navbar that applies backdrop filters on scroll.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/collections', label: 'Collections' },
    { path: '/projects', label: 'Projects' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'py-4 glass-panel border-b bg-black/60 border-white/5'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-lg md:text-xl font-black tracking-[0.4em] uppercase text-white hover:text-gold transition-colors duration-300"
            data-cursor="hover"
            data-cursor-text="HOME"
          >
            <img
              src="/logos/marble-mart-logo.png"
              alt="Marble Mart"
              className="w-8 h-8 rounded-full object-cover border border-gold/30 flex-shrink-0"
            />
            MARBLE MART
          </Link>

          {/* Links (Desktop) */}
          <div className="hidden md:flex gap-8 text-[11px] font-medium uppercase tracking-[0.25em]">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative py-1 hover:text-gold transition-colors duration-300 ${
                    isActive ? 'text-gold' : 'text-zinc-400'
                  }`
                }
                data-cursor="hover"
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* CTA (Desktop) */}
          <div className="hidden md:block">
            <Link
              to="/contact"
              className="border border-white/20 px-6 py-2.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.2em] bg-white/5 hover:bg-gold hover:text-black hover:border-gold transition-all duration-300"
              data-cursor="hover"
            >
              Inquire Luxury
            </Link>
          </div>

          {/* Burger (Mobile) */}
          <button
            onClick={() => setIsMobileOpen(true)}
            className="md:hidden text-zinc-300 hover:text-white transition-colors duration-300"
            aria-label="Open Navigation"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Nav Drawer */}
      <MobileNav
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        links={navLinks}
      />
    </>
  );
}
