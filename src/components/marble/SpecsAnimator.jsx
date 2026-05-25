import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollReveal } from '@/components/animations';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animated technical specifications dials and application badges.
 * Mimics an Apple-style comparison sheet.
 */
export default function SpecsAnimator({ specifications }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const fillBars = container.querySelectorAll('.spec-fill');
    
    // Animate progress bars on scroll
    const progressAnimation = gsap.fromTo(
      fillBars,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.6,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          toggleActions: 'play none none none',
          once: true,
        },
      }
    );

    return () => {
      if (progressAnimation.scrollTrigger) {
        progressAnimation.scrollTrigger.kill();
      }
      progressAnimation.kill();
    };
  }, [specifications]);

  // Parse values to get numeric percentages for progress indicators
  const parseCompressiveStrength = () => {
    const val = parseInt(specifications.compressiveStrength) || 100;
    return Math.min(100, Math.max(10, (val / 160) * 100)); // normalized out of max 160 MPa
  };

  const parseFlexuralStrength = () => {
    const val = parseFloat(specifications.flexuralStrength) || 10;
    return Math.min(100, Math.max(10, (val / 18) * 100)); // normalized out of max 18 MPa
  };

  const parseDensity = () => {
    const val = parseInt(specifications.density) || 2700;
    return Math.min(100, Math.max(10, ((val - 2300) / 600) * 100)); // normalized out of 2300-2900 kg/m³
  };

  const parseWaterAbsorption = () => {
    const val = parseFloat(specifications.waterAbsorption) || 0.15;
    // Lower water absorption is better, so we map 0.05% as 95% strength and 0.5% as 15% strength
    return Math.min(100, Math.max(10, (1 - val / 0.5) * 100));
  };

  const specsList = [
    {
      label: 'Compressive Load Resistance',
      value: specifications.compressiveStrength,
      percent: parseCompressiveStrength(),
      desc: 'Structural capacity to withstand vertical weight load forces.',
    },
    {
      label: 'Flexural Crack Strength',
      value: specifications.flexuralStrength,
      percent: parseFlexuralStrength(),
      desc: 'Resistance of slab to bending stresses or seismic shifts.',
    },
    {
      label: 'Slab Density Index',
      value: specifications.density,
      percent: parseDensity(),
      desc: 'Volumetric mass indicating solid crystalline structure.',
    },
    {
      label: 'Moisture Permeability Immunity',
      value: specifications.waterAbsorption,
      percent: parseWaterAbsorption(),
      desc: 'Geological resistance to water absorption and liquid staining.',
    },
  ];

  const applications = [
    { name: 'Indoor Flooring', status: 'highly qualified' },
    { name: 'Wall Cladding', status: 'highly qualified' },
    { name: 'Fireplace Mantles', status: 'qualified' },
    { name: 'Wet Areas & Spas', status: 'qualified (requires sealer)' },
    { name: 'Kitchen Countertops', status: 'highly qualified' },
  ];

  return (
    <section ref={containerRef} className="py-36 px-6 md:px-12 bg-black relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Column: Progress Bars */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div>
            <ScrollReveal direction="left">
              <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-4 block">
                Geological Attributes
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="text-3xl md:text-5xl font-bold font-serif uppercase tracking-tight text-white mb-6">
                Technical Data Sheet
              </h2>
            </ScrollReveal>
          </div>

          <div className="flex flex-col gap-6">
            {specsList.map((spec, idx) => (
              <div key={idx} className="flex flex-col gap-3">
                <div className="flex justify-between items-end text-[10px] uppercase tracking-widest font-semibold">
                  <span className="text-white">{spec.label}</span>
                  <span className="text-gold font-bold font-serif text-xs">{spec.value}</span>
                </div>
                {/* Progress bar line */}
                <div className="w-full h-[3.5px] bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="spec-fill h-full bg-gold origin-left"
                    style={{
                      width: `${spec.percent}%`,
                      transform: 'scaleX(0)', // initial state for GSAP
                    }}
                  />
                </div>
                <p className="text-[10px] text-zinc-500 font-light leading-relaxed">
                  {spec.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Applications Badges */}
        <div className="lg:col-span-5 flex flex-col gap-8 lg:pt-24">
          <ScrollReveal direction="right" className="bg-onyx/40 border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl backdrop-blur-md">
            <h3 className="text-white text-[10px] uppercase tracking-[0.25em] font-bold mb-6 border-b border-white/5 pb-4">
              Structural Applications
            </h3>
            
            <div className="flex flex-col gap-4">
              {applications.map((app, idx) => (
                <div key={idx} className="flex justify-between items-center py-2.5 border-b border-white/[0.03] last:border-b-0 text-[10px] uppercase tracking-widest">
                  <span className="text-zinc-300 font-semibold">{app.name}</span>
                  <span className="bg-white/5 border border-white/10 text-gold text-[8px] px-3 py-1 rounded-full font-bold">
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
