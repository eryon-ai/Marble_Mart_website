import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollReveal } from '@/components/animations';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animated count-up counter component.
 */
function CountUp({ end, suffix = '', duration = 2.0 }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const counterObj = { val: 0 };
    const countAnimation = gsap.to(counterObj, {
      val: end,
      duration: duration,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
        once: true,
      },
      onUpdate: () => {
        setValue(Math.floor(counterObj.val));
      },
    });

    return () => {
      if (countAnimation.scrollTrigger) {
        countAnimation.scrollTrigger.kill();
      }
      countAnimation.kill();
    };
  }, [end, duration]);

  return <span ref={ref}>{value}{suffix}</span>;
}

/**
 * Luxury statistics grid with authentic Marble Mart metrics.
 */
export default function StatsGrid() {
  const stats = [
    { value: 35, suffix: '+', label: 'Years Industry Excellence' },
    { value: 16, suffix: '+', label: 'Elite Corporate Clients' },
    { value: 6,  suffix: '+', label: 'Global Export Countries' },
    { value: 100, suffix: '%', label: 'Quality Inspected Slabs' },
  ];

  return (
    <section className="py-36 px-6 md:px-12 bg-black relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gold/[0.02] rounded-full pointer-events-none z-0 blur-[100px]" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {stats.map((stat, idx) => (
            <ScrollReveal
              key={idx}
              direction="up"
              delay={0.1 * idx}
              className="border border-white/5 bg-onyx/35 backdrop-blur-md rounded-[2.5rem] p-10 text-center hover:border-gold/20 transition-colors duration-300"
            >
              <h3 className="text-4xl md:text-6xl font-black font-serif text-white mb-3 tracking-tighter tabular-nums">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-[10px] text-zinc-500 uppercase tracking-[0.25em] font-semibold leading-relaxed">
                {stat.label}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
