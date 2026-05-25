import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Cinematic Scroll-Through Text Reveal.
 * Pins the viewport and zooms the letter "O" of "STONE" to act as a physical camera portal,
 * revealing a high-definition moving marble/villa installation behind it.
 * Refactored to be fully responsive across mobile, tablet, and desktop viewports.
 */
export default function CinematicScrollReveal() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const overlayRef = useRef(null);
  const videoRef = useRef(null);
  const captionRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    const overlay = overlayRef.current;
    const video = videoRef.current;
    const caption = captionRef.current;

    if (!container || !text || !overlay || !video || !caption) return;

    const mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 769px)",
      isMobile: "(max-width: 768px)"
    }, (context) => {
      const { isMobile } = context.conditions;

      // Mobile needs a larger scale factor since the base text font size is smaller
      const targetScale = isMobile ? 120 : 65;

      gsap.set(text, { scale: 1, transformOrigin: '50% 50%' });
      gsap.set(overlay, { opacity: 1 });
      gsap.set(caption, { opacity: 0, y: 30 });
      gsap.set(video, { scale: 1.15 });

      // GSAP ScrollTrigger timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=150%', // Pin and scrub for 1.5x viewport height
          pin: true,
          scrub: 1, // Smooth scrub delay
          anticipatePin: 1,
        },
      });

      // Animate zoom sequence
      tl.to(video, {
        scale: 1,
        duration: 1,
        ease: 'power1.out',
      }, 0)
      .to(text, {
        scale: targetScale, // Massive scale to push letter borders completely off-screen
        duration: 1.2,
        ease: 'power2.inOut',
      }, 0)
      .to(overlay, {
        opacity: 0, // Melt the overlay container away for perfect visual blending
        duration: 0.4,
        ease: 'power1.out',
      }, 0.8)
      .to(caption, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
      }, 0.9);

      return () => {
        // matchMedia automatically handles scrollTrigger cleanups!
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Premium direct Pexels/Vimeo architecture loop (Luxury kitchen marble island)
  const videoUrl = 'https://player.vimeo.com/external/435649371.sd.mp4?s=0e30491cb9652a65a6e2e5058c42a229c1598f82&profile_id=139&oauth2_token_id=57447761';

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-black z-30"
    >
      {/* Dynamic inline styles for responsive SVG typography */}
      <style>{`
        .stone-reveal-text {
          font-size: 145px;
          letter-spacing: 0.08em;
        }
        @media (max-width: 768px) {
          .stone-reveal-text {
            font-size: 65px;
            letter-spacing: 0.04em;
          }
        }
        @media (max-width: 480px) {
          .stone-reveal-text {
            font-size: 48px;
            letter-spacing: 0.02em;
          }
        }
      `}</style>

      {/* 1. Underlying cinematic video loop */}
      <div className="absolute inset-0 w-full h-full bg-black select-none pointer-events-none">
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60 z-[1]" />
      </div>

      {/* 2. Fullscreen SVG mask overlay */}
      <svg
        ref={overlayRef}
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full z-10 pointer-events-none select-none transition-opacity duration-300"
      >
        <defs>
          <mask id="stoneMask">
            {/* The white rect retains solid color */}
            <rect width="1000" height="600" fill="white" />
            {/* The black text punches a transparent portal through the rect */}
            <text
              ref={textRef}
              x="50%"
              y="50%"
              dominantBaseline="central"
              textAnchor="middle"
              fill="black"
              className="stone-reveal-text font-serif font-extrabold uppercase select-none"
            >
              STONE
            </text>
          </mask>
        </defs>

        {/* Applying mask onto dark background */}
        <rect
          width="1000"
          height="600"
          fill="#000000"
          mask="url(#stoneMask)"
        />
      </svg>

      {/* 3. Floating textual narrative fade-in */}
      <div
        ref={captionRef}
        className="absolute inset-x-0 bottom-16 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-3">
          Geological Legacy
        </span>
        <h3 className="text-xl md:text-3xl font-serif uppercase tracking-widest text-white max-w-xl leading-relaxed">
          Nature's Crystalline Sculpture, Crafted for Eternity
        </h3>
      </div>
    </section>
  );
}

