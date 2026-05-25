import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollReveal } from '@/components/animations';

/**
 * Actual client logos from old website + text fallback for missing ones.
 * Uses GPU-accelerated GSAP infinite scroll at 60fps.
 */

const CLIENTS = [
  { name: 'DLF',       logo: '/logos/DLF.png' },
  { name: 'Anant Raj', logo: '/logos/anant-raj.png' },
  { name: 'M3M',       logo: '/logos/M3M.png' },
  { name: 'Trehan',    logo: '/logos/trehan.png' },
  { name: 'Tata',      logo: '/logos/Tata.png' },
  { name: 'HDFC',      logo: '/logos/Hdfc.png' },
  { name: 'Omaxe',     logo: '/logos/Omax.png' },
  { name: 'Ansal',     logo: '/logos/ansal.png' },
  { name: 'Godrej',    logo: '/logos/godrej.png' },
  { name: 'Fortis',    logo: '/logos/Forties.png' },
  { name: 'AAOF',      logo: '/logos/aaof.png' },
  { name: 'Sarovar',   logo: '/logos/sarovar.png' },
  { name: 'Lalit',     logo: '/logos/lalit.png' },
  { name: 'Dhanuka',   logo: '/logos/Dhanuka.png' },
  { name: 'Bharti',    logo: '/logos/Bharti.png' },
  { name: 'GMR',       logo: '/logos/GMR.png' },
];

function LogoItem({ client }) {
  return (
    <div className="flex-shrink-0 flex items-center justify-center px-8 group">
      <div className="relative flex items-center justify-center h-16 w-36">
        <img
          src={client.logo}
          alt={client.name}
          className="max-h-12 max-w-[130px] object-contain filter grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-110"
          loading="lazy"
          onError={(e) => {
            // Fallback to text if logo missing
            e.currentTarget.style.display = 'none';
            const span = document.createElement('span');
            span.textContent = client.name;
            span.className = 'text-zinc-400 text-xs uppercase tracking-[0.3em] font-bold group-hover:text-gold transition-colors duration-300';
            e.currentTarget.parentNode.appendChild(span);
          }}
        />
      </div>
    </div>
  );
}

/**
 * Infinite scrolling client logo marquee with GSAP GPU acceleration.
 */
export default function ClientsMarquee() {
  const track1Ref = useRef(null);
  const track2Ref = useRef(null);
  const tweenRef = useRef(null);

  useEffect(() => {
    const track1 = track1Ref.current;
    const track2 = track2Ref.current;
    if (!track1 || !track2) return;

    // Set initial positions
    gsap.set(track2, { x: track1.scrollWidth });

    tweenRef.current = gsap.to([track1, track2], {
      x: `-=${track1.scrollWidth}`,
      duration: 35,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % track1.scrollWidth),
      },
      force3D: true,
    });

    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  // Pause on hover
  const handleMouseEnter = () => tweenRef.current?.pause();
  const handleMouseLeave = () => tweenRef.current?.resume();

  return (
    <section className="py-28 px-0 bg-zinc-950 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center">
        <ScrollReveal direction="fade">
          <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-4 block">
            Trusted By India&apos;s Finest
          </span>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="text-2xl md:text-4xl font-bold font-serif uppercase tracking-tight text-white mb-4">
            Our Happy Clients
          </h2>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.2}>
          <p className="text-zinc-500 text-xs uppercase tracking-widest max-w-lg mx-auto">
            Proudly serving India&apos;s top developers, hospitality groups, and luxury builders for 35+ years
          </p>
        </ScrollReveal>
      </div>

      {/* Marquee container */}
      <div
        className="relative overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label="Client logos marquee"
      >
        {/* Edge fade gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />

        <div className="flex" style={{ willChange: 'transform' }}>
          {/* Track 1 */}
          <div
            ref={track1Ref}
            className="flex items-center border-y border-white/5 py-6"
            style={{ willChange: 'transform' }}
          >
            {CLIENTS.map((c, i) => (
              <LogoItem key={`t1-${i}`} client={c} />
            ))}
          </div>
          {/* Track 2 (duplicate for seamless loop) */}
          <div
            ref={track2Ref}
            className="flex items-center border-y border-white/5 py-6 absolute top-0 left-0"
            style={{ willChange: 'transform' }}
            aria-hidden="true"
          >
            {CLIENTS.map((c, i) => (
              <LogoItem key={`t2-${i}`} client={c} />
            ))}
          </div>
        </div>
      </div>

      {/* Client name list (decorative) */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-14">
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3">
            {CLIENTS.map((c) => (
              <span
                key={c.name}
                className="text-[9px] uppercase tracking-[0.2em] text-zinc-600 border border-white/5 px-4 py-2 rounded-full hover:text-gold hover:border-gold/30 transition-all duration-300"
              >
                {c.name}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
