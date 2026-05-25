import { useEffect, useRef } from 'react';
import { ScrollReveal, ImageRevealMask } from '@/components/animations';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial brand story section with text scroll reveals and parallax imagery.
 * Implements clip-path masks on scroll and scrolling background watermark typography.
 */
export default function BrandStory() {
  const storyImg = '/img/showroom.jpg';
  
  const sectionRef = useRef(null);
  const watermarkRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const watermark = watermarkRef.current;
    if (!section || !watermark) return;

    // Slow horizontal drift for luxury editorial watermark
    gsap.to(watermark, {
      xPercent: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === section) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-32 px-6 md:px-12 bg-gradient-to-b from-black to-onyx relative z-10 overflow-hidden"
    >
      {/* Drifting Background Watermark text */}
      <div
        ref={watermarkRef}
        className="absolute bottom-6 left-1/4 text-[8rem] md:text-[15rem] font-bold font-serif text-white/[0.02] uppercase tracking-[0.25em] pointer-events-none select-none whitespace-nowrap z-0"
      >
        Marble Mart Heritage
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left editorial details */}
        <div className="lg:col-span-6">
          <ScrollReveal direction="left">
            <p className="uppercase tracking-[0.45em] text-[10px] md:text-xs text-gold font-medium mb-5">
              Architectural Standard
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h2 className="text-3xl md:text-6xl font-bold font-serif leading-[1.15] text-white uppercase">
              Stone Crafted
              <br />
              For Masterpieces
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className="mt-8 text-zinc-400 text-xs md:text-sm leading-relaxed max-w-xl font-light uppercase tracking-[0.15em]">
              Our commitment to quality, authenticity, and our desire to bring you the best from around the world have made us pioneers in importing carefully curated premier quality marble from the quarry straight to your homes — sourced from Italy, Spain, Greece, Turkey, Brazil, Norway &amp; more.
            </p>
            <p className="mt-4 text-zinc-500 text-xs md:text-sm leading-relaxed max-w-xl font-light">
              With 35+ years of industry excellence, our own state-of-the-art manufacturing facilities in Abu Road &amp; Behror, and showrooms in Chattarpur &amp; Kishangarh (New Delhi), we deliver a complete stone solution — from quarry to installation.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3} className="mt-10">
            <Link
              to="/about"
              className="border-b border-gold hover:border-white text-gold hover:text-white pb-2 text-[10px] uppercase tracking-widest font-semibold transition-all duration-300 light-sweep-hover"
              data-cursor="hover"
            >
              Discover Our Story
            </Link>
          </ScrollReveal>
        </div>

        {/* Right side parallax mask reveal image */}
        <div className="lg:col-span-6 w-full rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl">
          <ImageRevealMask
            src={storyImg}
            alt="High-end Marble Architecture Lobby"
            direction="left"
            containerClassName="h-[300px] md:h-[500px]"
          />
        </div>

      </div>
    </section>
  );
}
