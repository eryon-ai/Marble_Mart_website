import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { optimizeImage } from '@/services';

gsap.registerPlugin(ScrollTrigger);

/**
 * Fullscreen cinematic hero block introducing a specific luxury slab.
 * Mimics an Apple product layout with clean grids and floating specification badges.
 */
export default function DetailHero({ marble }) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const img = imgRef.current;
    const content = contentRef.current;
    if (!container || !img || !content) return;

    // Entrance zoom-out scale
    gsap.fromTo(
      img,
      { scale: 1.25, opacity: 0 },
      { scale: 1.05, opacity: 0.45, duration: 2.2, ease: 'power3.out' }
    );

    // Stagger detail text slide-ups
    gsap.fromTo(
      content.children,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        stagger: 0.2,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        delay: 0.1,
      }
    );

    // Parallax on scroll
    gsap.to(img, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === container) t.kill();
      });
    };
  }, [marble]);

  // Rarity calculator based on collection slug
  const getRarity = () => {
    if (marble.collectionSlug === 'onyx') return 'SEMIPRECIOUS CRYSTALLINE — RARE';
    if (marble.collectionSlug === 'imported-marble') return 'ARCHITECTURAL CLASS A — IMPORTED';
    if (marble.collectionSlug === 'nano') return 'ENGINEERED CRYTO-GLAZE — PREMIUM';
    return 'PREMIUM COMMISSION GRADE';
  };

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex items-center justify-center bg-black overflow-hidden"
    >
      {/* Background Slab Image with Parallax wrapper */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <img
          ref={imgRef}
          src={optimizeImage(marble.image, { width: 1800 })}
          alt={marble.name}
          className="w-full h-full object-cover opacity-0 scale-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black z-[2]" />
        <div className="light-leak z-[3] opacity-60" />
      </div>

      {/* Floating radial glow backlighting */}
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-gold/5 rounded-full pointer-events-none z-[1] blur-[110px]" />

      {/* Main Contents Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Editorial Summary Panel */}
        <div ref={contentRef} className="lg:col-span-8 flex flex-col gap-6 items-start">
          <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold bg-white/5 border border-white/10 px-4 py-2 rounded-full opacity-0">
            {getRarity()}
          </span>

          <h1 className="text-4xl md:text-7xl lg:text-[7.5rem] font-bold font-serif uppercase tracking-tight text-white leading-none opacity-0">
            {marble.name}
          </h1>

          <p className="max-w-xl text-zinc-400 text-xs md:text-sm leading-relaxed tracking-[0.1em] font-light uppercase border-l-2 border-gold/40 pl-6 py-1 opacity-0">
            {marble.description}
          </p>

          {/* Configuration Summary Badges */}
          <div className="flex flex-wrap gap-4 mt-6 opacity-0">
            <div className="bg-onyx/60 border border-white/5 backdrop-blur-md px-6 py-4 rounded-[1.5rem] text-[10px] uppercase tracking-widest text-zinc-400 flex flex-col gap-1">
              <span className="text-zinc-600 text-[8px]">ORIGIN REGION</span>
              <span className="text-white font-medium">{marble.origin}</span>
            </div>
            <div className="bg-onyx/60 border border-white/5 backdrop-blur-md px-6 py-4 rounded-[1.5rem] text-[10px] uppercase tracking-widest text-gold flex flex-col gap-1">
              <span className="text-zinc-600 text-[8px]">VEIN WEIGHT</span>
              <span className="font-semibold text-gold">{marble.color}</span>
            </div>
            <div className="bg-onyx/60 border border-white/5 backdrop-blur-md px-6 py-4 rounded-[1.5rem] text-[10px] uppercase tracking-widest text-zinc-400 flex flex-col gap-1">
              <span className="text-zinc-600 text-[8px]">DEFAULT FINISH</span>
              <span className="text-white font-medium">{marble.finish}</span>
            </div>
          </div>
        </div>

        {/* Right side: configuration hint */}
        <div className="lg:col-span-4 hidden lg:flex flex-col items-end text-right justify-center h-full">
          <div className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 animate-pulse">
            Scroll to configure slab texture finish & lighting
          </div>
          <div className="w-[1.5px] h-[40px] bg-white/10 mt-6 relative overflow-hidden rounded-full">
            <div className="absolute top-0 left-0 w-full h-[60%] bg-gold rounded-full animate-[bounce_2s_infinite]" />
          </div>
        </div>

      </div>
    </section>
  );
}
