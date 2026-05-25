import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { optimizeImage } from '@/services';

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned horizontal gallery displaying high-resolution slab details.
 * Implements vertical-to-horizontal scroll translation and floating glassmorphic tags.
 */
export default function HorizontalGallery() {
  const outerRef = useRef(null);
  const containerRef = useRef(null);

  const calacattaImg = '/marbles/imported-marble/kalkata-white.png';
  const pietraImg = '/marbles/imported-marble/pietra-grey.png';

  useEffect(() => {
    const outer = outerRef.current;
    const container = containerRef.current;
    if (!outer || !container) return;

    // Translate horizontal container leftwards on vertical scroll
    const scrollAnimation = gsap.to(container, {
      xPercent: -66.666, // Translate by 2/3 of its width (since it has 3 slides)
      ease: 'none',
      scrollTrigger: {
        trigger: outer,
        start: 'top top',
        end: () => `+=${window.innerHeight * 2.5}`, // Pin duration
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      if (scrollAnimation.scrollTrigger) {
        scrollAnimation.scrollTrigger.kill();
      }
      scrollAnimation.kill();
    };
  }, []);

  return (
    <div ref={outerRef} className="horizontal-outer bg-zinc-950">
      <div ref={containerRef} className="horizontal-scroll-container">
        
        {/* Slide 1: Introduction Title Slide */}
        <div className="horizontal-scroll-slide bg-zinc-950 flex flex-col justify-center items-center px-6 text-center select-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_60%)] pointer-events-none" />
          <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-6">
            Macro Curation
          </span>
          <h2 className="text-4xl md:text-7xl font-serif uppercase tracking-[0.2em] text-white leading-none">
            The Slab Gallery
          </h2>
          <p className="max-w-md mx-auto mt-6 text-zinc-500 text-xs md:text-sm tracking-widest uppercase leading-relaxed font-light">
            Scroll vertically to slide through geological masterpieces in high definition.
          </p>
          <div className="mt-12 text-[10px] uppercase tracking-[0.3em] text-zinc-600 animate-pulse">
            Keep Scrolling Down →
          </div>
        </div>

        {/* Slide 2: Calacatta Slab Display */}
        <div className="horizontal-scroll-slide relative flex items-center justify-start px-8 md:px-24">
          {/* Fullscreen Slab Close-up */}
          <img
            src={optimizeImage(calacattaImg, { width: 1800 })}
            alt="Calacatta White Slab closeup"
            className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-[1]" />

          {/* Floating glassmorphic information card */}
          <div className="relative z-10 max-w-md glass-card rounded-[2.5rem] p-8 md:p-12 border border-white/5 shadow-2xl backdrop-blur-xl">
            <span className="text-[9px] uppercase tracking-widest text-gold font-semibold mb-2 block">
              ORIGIN: APUAN ALPS, ITALY
            </span>
            <h3 className="text-2xl md:text-3xl font-bold uppercase font-serif tracking-wider text-gold mb-4">
              Calacatta White
            </h3>
            <p className="text-zinc-400 text-xs leading-relaxed font-light mb-6">
              A highly exclusive white marble defined by its bold, dramatic grey and subtle golden veining sweeping across an elegant ivory-white backdrop. Highly coveted in luxury commissions.
            </p>
            <div className="flex gap-4 text-[9px] uppercase tracking-widest text-zinc-500 font-semibold">
              <span>Shade: Luxury White</span>
              <span>•</span>
              <span>Finish: High Polished</span>
            </div>
          </div>
        </div>

        {/* Slide 3: Pietra Grey Slab Display */}
        <div className="horizontal-scroll-slide relative flex items-center justify-end px-8 md:px-24">
          {/* Fullscreen Slab Close-up */}
          <img
            src={optimizeImage(pietraImg, { width: 1800 })}
            alt="Pietra Grey Slab closeup"
            className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent z-[1]" />

          {/* Floating glassmorphic information card */}
          <div className="relative z-10 max-w-md glass-card rounded-[2.5rem] p-8 md:p-12 border border-white/5 shadow-2xl backdrop-blur-xl">
            <span className="text-[9px] uppercase tracking-widest text-gold font-semibold mb-2 block">
              ORIGIN: ISFAHAN, IRAN
            </span>
            <h3 className="text-2xl md:text-3xl font-bold uppercase font-serif tracking-wider text-white mb-4">
              Pietra Grey
            </h3>
            <p className="text-zinc-400 text-xs leading-relaxed font-light mb-6">
              A stunning, contemporary charcoal-graphite marble accented with crisp, sharp white linear veins. Sourced from the finest quarries, it offers a dramatic visual contrast for minimalist luxury designs.
            </p>
            <div className="flex gap-4 text-[9px] uppercase tracking-widest text-zinc-500 font-semibold">
              <span>Shade: Charcoal Grey</span>
              <span>•</span>
              <span>Finish: Polished / Honed</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
