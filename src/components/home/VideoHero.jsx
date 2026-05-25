import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Fullscreen video hero background with cinematic text reveals,
 * parallax tracking, and floating luxury overlays.
 */
export default function VideoHero() {
  const videoUrl = '/img/marblevideo.mp4';
  
  const heroRef = useRef(null);
  const mediaContainerRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const mediaContainer = mediaContainerRef.current;
    const content = contentRef.current;
    if (!hero || !mediaContainer || !content) return;

    // 1. Entrance staggered fade in
    const items = content.querySelectorAll('.hero-stagger');
    gsap.fromTo(
      items,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.8,
        stagger: 0.25,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        delay: 0.2,
      }
    );

    // 2. Parallax scroll triggers
    gsap.to(mediaContainer, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to(content, {
      yPercent: -12,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === hero) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Fullscreen Video loop container */}
      <div ref={mediaContainerRef} className="absolute inset-0 w-full h-full pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-35 scale-105"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
        {/* Dynamic ambient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-black z-[2]" />
        <div className="light-leak z-[3]" />
      </div>

      {/* Centered Editorial Typography */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col items-center"
      >
        <p className="hero-stagger uppercase tracking-[0.65em] text-[10px] md:text-xs text-gold font-bold mb-6 opacity-0">
          Sculpting Timeless Masterpieces
        </p>

        <h1 className="hero-stagger text-5xl md:text-8xl lg:text-[8rem] font-black leading-[1.05] tracking-tight uppercase font-serif text-white text-center opacity-0 max-w-6xl">
          Immersive
          <span className="text-shimmer block mt-2">Stone Sanctuary</span>
        </h1>

        <p className="hero-stagger max-w-2xl mx-auto mt-8 text-zinc-400 text-xs md:text-sm leading-relaxed tracking-[0.25em] font-light uppercase opacity-0">
          Decades of Carrara stone curation, engineered for luxury villas, iconic projects, and custom architectural commissions.
        </p>

        <div className="hero-stagger mt-12 flex flex-wrap justify-center gap-6 opacity-0">
          <Link
            to="/collections"
            className="bg-white text-black hover:bg-gold hover:scale-105 px-8 py-4 rounded-full text-[10px] uppercase tracking-[0.25em] font-bold transition-all duration-300 shadow-2xl light-sweep-hover"
            data-cursor="hover"
            data-cursor-text="EXPLORE"
          >
            Showroom Collections
          </Link>
          <Link
            to="/contact"
            className="border border-white/20 hover:border-gold hover:text-gold px-8 py-4 rounded-full text-[10px] uppercase tracking-[0.25em] font-bold backdrop-blur-md bg-white/5 transition-all duration-300 light-sweep-hover"
            data-cursor="hover"
            data-cursor-text="BOOK VIEWING"
          >
            Private Inquiries
          </Link>
        </div>
      </div>

      {/* Bottom scroll tracker arrows */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-[9px] uppercase tracking-[0.3em] text-zinc-500">Scroll</span>
        <div className="w-[1.5px] h-[30px] bg-white/10 rounded-full overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-[60%] bg-gold rounded-full animate-[bounce_2.2s_infinite]" />
        </div>
      </div>
    </section>
  );
}
