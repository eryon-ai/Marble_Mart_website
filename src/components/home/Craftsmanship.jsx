import { useState } from 'react';
import { ScrollReveal } from '@/components/animations';
import { optimizeImage } from '@/services';

/**
 * Interactive Craftsmanship section outlining the 4 stages of stone refinement.
 */
export default function Craftsmanship() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Quarry Extraction',
      subtitle: 'Sourcing Pure Metamorphic Blocks',
      description: 'We inspect quarry walls in the Apuan Alps of Italy, the mountains of Drama in Greece, and Turkish highlands, securing blocks with optimal crystallization.',
      image: 'https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?q=80&w=1600&auto=format&fit=crop',
    },
    {
      num: '02',
      title: 'Precision Bookmatching',
      subtitle: 'Mirroring Nature’s Geometries',
      description: 'Consecutive stone slabs are sliced and arranged in pairs, mirroring vein networks to produce symmetrical, butterfly-wing architectural statements.',
      image: '/marbles/imported-marble/statuario.png',
    },
    {
      num: '03',
      title: 'Water-Jet CNC Calibration',
      subtitle: 'Millimeter-Grade Engineering',
      description: 'Using high-pressure water-jet CNC routers, we carve panels to match architectural files precisely, ensuring clean lines and joints.',
      image: '/marbles/imported-marble/pietra-grey.png',
    },
    {
      num: '04',
      title: 'Artisanal Hand Polishing',
      subtitle: 'Surface Finish Customization',
      description: 'Experienced stone masons polish the stone using diamond abrasives, tailoring finishes to specific requirements (polished, honed, or leathered texture).',
      image: '/marbles/onyx/honey-onyx.png',
    },
  ];

  return (
    <section className="py-36 px-6 md:px-12 bg-black relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column: Interactive Image Panel */}
        <div className="lg:col-span-6 relative">
          <ScrollReveal direction="left" className="relative rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl h-[350px] md:h-[500px]">
            {steps.map((step, idx) => (
              <img
                key={idx}
                src={optimizeImage(step.image, { width: 1000 })}
                alt={step.title}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1s] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  activeStep === idx ? 'opacity-70 scale-100' : 'opacity-0 scale-110 pointer-events-none'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white z-10">
              <span className="text-[10px] uppercase tracking-widest text-gold mb-1 block">
                {steps[activeStep].subtitle}
              </span>
              <h4 className="text-xl font-bold uppercase tracking-widest">
                {steps[activeStep].title}
              </h4>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column: Step Selectors list */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          <div>
            <ScrollReveal direction="right">
              <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-4 block">
                Masonry System
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="text-3xl md:text-5xl font-bold font-serif uppercase tracking-tight text-white mb-6">
                Refinement Process
              </h2>
            </ScrollReveal>
          </div>

          <div className="flex flex-col gap-4">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`group border rounded-[2rem] p-6 cursor-none transition-all duration-300 ${
                    isActive
                      ? 'border-gold bg-gold/[0.03] shadow-lg'
                      : 'border-white/5 hover:border-white/20 bg-white/[0.01]'
                  }`}
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-6">
                    <span className={`text-xl font-black font-serif transition-colors duration-300 ${
                      isActive ? 'text-gold' : 'text-zinc-600 group-hover:text-zinc-400'
                    }`}>
                      {step.num}
                    </span>
                    <div>
                      <h3 className={`text-base font-bold uppercase tracking-widest transition-colors duration-300 ${
                        isActive ? 'text-gold' : 'text-white'
                      }`}>
                        {step.title}
                      </h3>
                      {isActive && (
                        <p className="text-zinc-400 text-xs mt-3 leading-relaxed font-light transform transition-all duration-500">
                          {step.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
