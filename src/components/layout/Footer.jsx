import { Link } from 'react-router-dom';

const SOCIALS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/share/18szo4WKhJ/?mibextid=wwXIfr',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073C24 5.406 18.627 0 12 0S0 5.406 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.234 2.686.234v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/marblemart2025?igsh=MWR0bmo5eDB0dG90Nw%3D%3D&utm_source=qr',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
  },
  {
    name: 'Email',
    href: 'mailto:sanjeev9000@gmail.com',
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    ),
  },
];

/**
 * Premium structured brand footer with real Marble Mart contact details.
 */
export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-onyx/50 py-20 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

        {/* Brand Bio */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/logos/marble-mart-logo.png"
              alt="Marble Mart Logo"
              className="w-10 h-10 rounded-full object-cover border border-gold/30"
            />
            <Link
              to="/"
              className="text-xl font-black tracking-[0.4em] uppercase text-white hover:text-gold transition-colors duration-300"
              data-cursor="hover"
            >
              MARBLE MART
            </Link>
          </div>
          <p className="text-zinc-500 text-xs mt-4 max-w-sm leading-relaxed uppercase tracking-[0.12em]">
            35+ Years of Industry Excellence. Premium natural stone sourced from Italy, Spain, Greece, Turkey, Brazil & Norway. Trusted by India&apos;s top developers.
          </p>

          {/* Social links */}
          <div className="flex gap-3 mt-6">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="w-8 h-8 rounded-full border border-white/10 hover:border-gold flex items-center justify-center text-zinc-400 hover:text-gold transition-all duration-300"
                data-cursor="hover"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Explore Links */}
        <div>
          <h4 className="text-white text-[11px] uppercase tracking-[0.2em] font-semibold mb-6">Explore</h4>
          <ul className="flex flex-col gap-3 text-[10px] uppercase tracking-[0.15em] text-zinc-400">
            <li><Link to="/collections" className="hover:text-gold transition-colors duration-300" data-cursor="hover">Collections</Link></li>
            <li><Link to="/projects" className="hover:text-gold transition-colors duration-300" data-cursor="hover">Projects</Link></li>
            <li><Link to="/gallery" className="hover:text-gold transition-colors duration-300" data-cursor="hover">Gallery</Link></li>
            <li><Link to="/about" className="hover:text-gold transition-colors duration-300" data-cursor="hover">About Brand</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors duration-300" data-cursor="hover">Contact</Link></li>
          </ul>
        </div>

        {/* Collection Slabs Links */}
        <div>
          <h4 className="text-white text-[11px] uppercase tracking-[0.2em] font-semibold mb-6">Collections</h4>
          <ul className="flex flex-col gap-3 text-[10px] uppercase tracking-[0.15em] text-zinc-400">
            <li><Link to="/collections?category=imported-marble" className="hover:text-gold transition-colors duration-300" data-cursor="hover">Imported Marble</Link></li>
            <li><Link to="/collections?category=onyx" className="hover:text-gold transition-colors duration-300" data-cursor="hover">Natural Onyx</Link></li>
            <li><Link to="/collections?category=indian-marble" className="hover:text-gold transition-colors duration-300" data-cursor="hover">Indian Marble</Link></li>
            <li><Link to="/collections?category=indian-granite" className="hover:text-gold transition-colors duration-300" data-cursor="hover">Indian Granite</Link></li>
            <li><Link to="/collections?category=nano" className="hover:text-gold transition-colors duration-300" data-cursor="hover">Nano & Quartz</Link></li>
          </ul>
        </div>

        {/* Real Contact Info */}
        <div>
          <h4 className="text-white text-[11px] uppercase tracking-[0.2em] font-semibold mb-6">Contact</h4>
          <ul className="flex flex-col gap-4 text-[10px] tracking-[0.12em] text-zinc-400 font-light">
            <li className="flex gap-2 items-start leading-relaxed">
              <span className="text-gold mt-0.5">📍</span>
              <span>Khasra No. 383, Near Shanidham Mandir, Shani Mandir Road, Main Chattarpur Road, New Delhi – 110074</span>
            </li>
            <li className="flex gap-2 items-center">
              <span className="text-gold">📞</span>
              <a href="tel:+919910059659" className="hover:text-gold transition-colors duration-300">+91 99100 59659</a>
            </li>
            <li className="flex gap-2 items-center">
              <span className="text-gold">📞</span>
              <a href="tel:+919560158551" className="hover:text-gold transition-colors duration-300">+91 95601 58551</a>
            </li>
            <li className="flex gap-2 items-center">
              <span className="text-gold">✉</span>
              <a href="mailto:sanjeev9000@gmail.com" className="hover:text-gold transition-colors duration-300">sanjeev9000@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Under footer lines */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-8 text-[9px] uppercase tracking-[0.25em] text-zinc-600">
        <p className="mb-4 md:mb-0">© 2024 MARBLE MART — ESTABLISHED 1991 · NEW DELHI · ABU ROAD · BEHROR</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gold transition-colors duration-300" data-cursor="hover">Privacy</a>
          <a href="#" className="hover:text-gold transition-colors duration-300" data-cursor="hover">Terms of service</a>
        </div>
      </div>
    </footer>
  );
}
