import { useEffect, memo } from 'react';
import { NavLink } from 'react-router-dom';
import { m, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Slide-in mobile navigation drawer.
 */
function MobileNav({ isOpen, onClose, links }) {
  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const drawerVariants = {
    closed: {
      x: '100%',
      transition: {
        type: 'tween',
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    open: {
      x: 0,
      transition: {
        type: 'tween',
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: 25 },
    open: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur Mask */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-[90] cursor-pointer backdrop-blur-sm"
          />

          {/* Side Drawer */}
          <m.div
            variants={drawerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed top-0 right-0 bottom-0 h-full w-[80%] max-w-[360px] bg-onyx border-l border-white/5 p-8 flex flex-col justify-between z-[100] shadow-2xl"
          >
            {/* Header / Close button */}
            <div>
              <div className="flex justify-between items-center mb-16">
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Navigation</span>
                <button
                  onClick={onClose}
                  className="text-zinc-400 hover:text-white p-2"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Menu Links */}
              <div className="flex flex-col gap-6 text-lg uppercase tracking-[0.2em] font-light">
                {links.map((link) => (
                  <m.div key={link.path} variants={itemVariants}>
                    <NavLink
                      to={link.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `hover:text-gold transition-colors duration-300 block py-1 ${
                          isActive ? 'text-gold' : 'text-zinc-300'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </m.div>
                ))}
              </div>
            </div>

            {/* CTA bottom details */}
            <m.div variants={itemVariants} className="w-full flex flex-col gap-8">
              <NavLink
                to="/contact"
                onClick={onClose}
                className="w-full text-center py-4 rounded-full border border-gold text-gold text-xs font-semibold uppercase tracking-[0.2em] bg-gold/5 hover:bg-gold hover:text-black transition-all duration-300"
              >
                Inquire Luxury
              </NavLink>

              <div className="text-center text-[9px] text-zinc-600 uppercase tracking-[0.2em]">
                © 2026 MARBLE MART SHOWCASE
              </div>
            </m.div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default memo(MobileNav);
