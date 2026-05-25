import { Link } from 'react-router-dom';
import PageTransition from '@/layouts/PageTransition';
import { TextAnimate } from '@/components/animations';

/**
 * Luxury 404 Error page.
 */
export default function NotFound() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center p-6 select-none relative z-10">
        
        <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold mb-4 block">
          Error 404
        </span>
        
        <TextAnimate
          text="Lost In Stone"
          className="text-4xl md:text-6xl font-bold font-serif uppercase tracking-widest text-white mb-6"
        />
        
        <p className="text-zinc-500 text-[10px] md:text-xs uppercase tracking-[0.2em] max-w-xs leading-relaxed mb-10 font-light">
          The architectural coordinates you requested could not be resolved.
        </p>
        
        <Link
          to="/"
          className="bg-white hover:bg-gold text-black px-8 py-4 rounded-full text-[9px] uppercase tracking-[0.25em] font-bold transition-all duration-300 shadow-xl"
          data-cursor="hover"
        >
          Return to Sanctuary
        </Link>

      </div>
    </PageTransition>
  );
}
