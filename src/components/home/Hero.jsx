import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { optimizeImage } from '@/services';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Cinematic home landing hero section with slide-in text and custom scroll indicators.
 * Implements hardware-accelerated layered parallax, floating glow blobs, and image zoom reveals.
 */
export default function Hero() {
  const bgImg = 'https://images.unsplash.com/photo-1618221469555-7f3ad97540d6?q=80&w=2000&auto=format&fit=crop';
  
  const heroRef = useRef(null);
  const bgContainerRef = useRef(null);
  const bgImgRef = useRef(null);
  const contentRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const bgContainer = bgContainerRef.current;
    const bgImgElement = bgImgRef.current;
    const content = contentRef.current;
    const glow = glowRef.current;
    if (!hero || !bgContainer || !bgImgElement || !content) return;

    // 1. Cinematic entrance zoom-out animation
    gsap.fromTo(
      bgImgElement,
      { scale: 1.25, opacity: 0 },
      { scale: 1.05, opacity: 0.35, duration: 2.5, ease: 'power3.out' }
    );

    // 2. Stagger text reveals
    const children = content.querySelectorAll('.stagger-item');
    gsap.fromTo(
      children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.6,
        stagger: 0.2,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        delay: 0.2,
      }
    );

    // 3. Layered Parallax Scroll Trigger
    gsap.to(bgContainer, {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to(content, {
      yPercent: -10,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // 4. Slow floating query orb animation
    if (glow) {
      gsap.to(glow, {
        x: '+=60',
        y: '-=40',
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === hero) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background optimized banner with parallax wrapper */}
      <div ref={bgContainerRef} className="absolute inset-0 w-full h-full pointer-events-none">
        <img
          ref={bgImgRef}
          src={optimizeImage(bgImg, { width: 2000 })}
          alt="Luxury Marble Mart Background"
          className="w-full h-full object-cover opacity-0 scale-125"
        />
        {/* Cinematic dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black z-[2]" />
        
        {/* Animated Light Leak overlay */}
        <div className="light-leak z-[3]" />
      </div>

      {/* Floating radial glow blob */}
      <div
        ref={glowRef}
        className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold/5 rounded-full pointer-events-none z-[1] blur-[110px]"
      />

      {/* Centered contents */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col items-center"
      >
        <p className="stagger-item uppercase tracking-[0.5em] text-[10px] md:text-xs text-gold font-medium mb-6 opacity-0">
          Cinematic Marble Experience
        </p>

        {/* Cinematic split word slide-up typography */}
        <h1 className="stagger-item text-4xl md:text-7xl lg:text-[7.5rem] font-bold leading-[1.1] tracking-tight uppercase font-serif text-white text-center opacity-0 max-w-5xl">
          Sculpting
          <span className="text-shimmer block">Luxury Stone</span>
        </h1>

        <p className="stagger-item max-w-xl mx-auto mt-8 text-zinc-400 text-xs md:text-sm leading-relaxed tracking-[0.2em] font-light uppercase opacity-0">
          An immersive architectural stone experience crafted for luxury villas, premium hotels, and elite designers.
        </p>

        {/* Buttons triggers */}
        <div className="stagger-item mt-12 flex flex-wrap justify-center gap-6 opacity-0">
          <Link
            to="/collections"
            className="bg-white text-black hover:bg-gold hover:scale-105 px-8 py-4 rounded-full text-[10px] uppercase tracking-[0.25em] font-bold transition-all duration-300 shadow-xl light-sweep-hover"
            data-cursor="hover"
            data-cursor-text="DISCOVER"
          >
            Explore Slabs
          </Link>
          <Link
            to="/projects"
            className="border border-white/20 hover:border-gold hover:text-gold px-8 py-4 rounded-full text-[10px] uppercase tracking-[0.25em] font-bold backdrop-blur-md bg-white/5 transition-all duration-300 light-sweep-hover"
            data-cursor="hover"
            data-cursor-text="PORTFOLIO"
          >
            View Projects
          </Link>
        </div>
      </div>

      {/* Animated scroll down indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-[9px] uppercase tracking-[0.3em] text-zinc-500">Scroll</span>
        <div className="w-[1.5px] h-[30px] bg-white/10 rounded-full overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full bg-gold animate-[bounce_2s_infinite]" />
        </div>
      </div>
    </section>
  );
}
