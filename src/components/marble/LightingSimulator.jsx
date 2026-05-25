import { useState } from 'react';
import { ScrollReveal } from '@/components/animations';
import { optimizeImage } from '@/services';

/**
 * Interactive color temperature simulator.
 * Simulates how the marble looks under different architectural lighting profiles.
 * Mimics a Tesla-style hardware configurator.
 */
export default function LightingSimulator({ image }) {
  const [lightPreset, setLightPreset] = useState(0); // 0: Golden Hour, 1: Natural Noon, 2: Warm Sunset, 3: Cool LED
  const [intensity, setIntensity] = useState(70); // 0-100% opacity of overlay

  const presets = [
    {
      name: 'Golden Hour (3000K)',
      color: 'rgba(243, 229, 171, 0.16)',
      filter: 'brightness-[0.98] contrast-[1.03] saturate-[1.12]',
      desc: 'Simulates the low-angle warm sunlight sweeping across residential facades and kitchen islands.',
    },
    {
      name: 'Natural Noon (5500K)',
      color: 'rgba(255, 255, 255, 0.12)',
      filter: 'brightness-[1.08] contrast-[1.08] saturate-[0.98]',
      desc: 'Simulates direct, high-overhead sunlight highlighting clear white backgrounds and quartz sparkles.',
    },
    {
      name: 'Warm Sunset (2500K)',
      color: 'rgba(212, 124, 17, 0.20)',
      filter: 'brightness-[0.92] contrast-[1.02] saturate-[1.25]',
      desc: 'Simulates rich copper rays emphasizing classical warm veins and texture relief shading.',
    },
    {
      name: 'Cool LED (4000K)',
      color: 'rgba(173, 216, 230, 0.15)',
      filter: 'brightness-[1.02] contrast-[0.98] saturate-[0.88] hue-rotate-[-3deg]',
      desc: 'Simulates indoor architectural LED spotlights and recessed strip lighting in commercial lobbies.',
    },
  ];

  return (
    <section className="py-36 px-6 md:px-12 bg-zinc-950 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column: Interactive Image Frame */}
        <div className="lg:col-span-7 flex flex-col gap-6 w-full">
          <ScrollReveal direction="fade" className="relative overflow-hidden w-full h-[380px] md:h-[480px] rounded-[3rem] border border-white/5 bg-onyx shadow-2xl">
            {/* Base Slab Image */}
            <img
              src={optimizeImage(image, { width: 1200 })}
              alt="Marble Slab under lighting simulation"
              className={`w-full h-full object-cover transition-all duration-700 ease-out ${presets[lightPreset].filter}`}
            />

            {/* Dynamic light color overlay blending */}
            <div
              className="absolute inset-0 transition-all duration-700 pointer-events-none mix-blend-color-burn"
              style={{
                backgroundColor: presets[lightPreset].color,
                opacity: intensity / 100,
              }}
            />

            {/* Ambient light glare overlay */}
            <div
              className="absolute inset-0 pointer-events-none mix-blend-overlay transition-all duration-700"
              style={{
                background: `linear-gradient(135deg, rgba(255,255,255,${(intensity / 100) * 0.12}) 0%, transparent 60%)`,
              }}
            />

            <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md border border-white/5 px-4 py-2 rounded-full text-[9px] uppercase tracking-widest text-zinc-400">
              LIGHTING SIMULATION: {presets[lightPreset].name}
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column: Configurator Panel */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <ScrollReveal direction="right">
              <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-4 block">
                Interactive Configurator
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="text-3xl md:text-5xl font-bold font-serif uppercase tracking-tight text-white mb-6">
                Light Simulation
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.2}>
              <p className="text-zinc-500 text-xs md:text-sm leading-relaxed max-w-md font-light uppercase tracking-[0.1em]">
                Architectural lighting significantly transforms a stone’s visual character. Select a light temperature preset below.
              </p>
            </ScrollReveal>
          </div>

          {/* Preset Buttons */}
          <div className="flex flex-col gap-3">
            {presets.map((preset, idx) => {
              const isActive = lightPreset === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setLightPreset(idx)}
                  className={`w-full text-left border rounded-[2rem] p-5 cursor-none transition-all duration-300 ${
                    isActive
                      ? 'border-gold bg-gold/[0.03] shadow-lg'
                      : 'border-white/5 hover:border-white/20 bg-white/[0.01]'
                  }`}
                  data-cursor="pointer"
                >
                  <div className="flex flex-col gap-1">
                    <span className={`text-xs font-bold uppercase tracking-widest ${
                      isActive ? 'text-gold' : 'text-white'
                    }`}>
                      {preset.name}
                    </span>
                    {isActive && (
                      <p className="text-zinc-400 text-[11px] leading-relaxed mt-2 font-light">
                        {preset.desc}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Intensity Slider */}
          <ScrollReveal direction="up" delay={0.3} className="bg-white/[0.02] border border-white/5 p-6 rounded-[2rem] flex flex-col gap-4">
            <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
              <span>Light Intensity</span>
              <span className="text-white">{intensity}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="w-full h-[3px] bg-white/10 rounded-full appearance-none outline-none cursor-none accent-gold"
              data-cursor="pointer"
            />
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
