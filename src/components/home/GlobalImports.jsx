import { useState } from 'react';
import { ScrollReveal } from '@/components/animations';

/**
 * Stylized global import map node selectors.
 * Displays quarry coordinates with glowing golden pins and active info cards.
 */
export default function GlobalImports() {
  const [activePin, setActivePin] = useState(0);

  const pins = [
    {
      id: 0,
      region: 'Carrara, Italy',
      coord: '44.0792° N, 10.1017° E',
      type: 'Calacatta Oro & Statuario & Bianco',
      elevation: '950m ASL',
      desc: 'Quarried from the Apuan Alps, the world-renowned source of premium white marble for structural columns and luxury bookmatched installations. One of Marble Mart’s primary import origins.',
      top: '35%',
      left: '42%',
    },
    {
      id: 1,
      region: 'Macael, Spain',
      coord: '37.3311° N, 2.3041° W',
      type: 'Dark Emperador & Macael White',
      elevation: '550m ASL',
      desc: 'Source of rich Dark Emperador and clean white Spanish marble. Marble Mart imports several Spanish slabs directly from certified quarries in Almeria province.',
      top: '48%',
      left: '26%',
    },
    {
      id: 2,
      region: 'Alanya, Turkey',
      coord: '36.5444° N, 31.9954° E',
      type: 'Armani Grey & Crema Anatolia & Pietra Grey',
      elevation: '720m ASL',
      desc: 'High-elevation quarries yielding Armani Grey, Pietra Grey, Omani Grey, and warm cream tones — all part of Marble Mart’s imported marble collection available at the Chattarpur showroom.',
      top: '52%',
      left: '68%',
    },
  ];

  return (
    <section className="py-36 px-6 md:px-12 bg-zinc-950 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-20 text-center">
          <ScrollReveal direction="fade">
            <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-4 block">
              Supply Network
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-bold font-serif uppercase tracking-tight text-white mb-6">
              Global Import Network
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <p className="max-w-xl mx-auto text-zinc-500 text-xs md:text-sm tracking-widest uppercase leading-relaxed font-light">
              Direct quarry partnerships across Italy, Spain, Greece, Turkey, Brazil &amp; Norway.
              Also exporting to UAE · South Africa · Iraq · Slovakia · Ecuador · Russia.
            </p>
          </ScrollReveal>
        </div>

        {/* Interactive Map Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Map canvas (Asymmetric Grid Container) */}
          <div className="lg:col-span-7 relative bg-onyx/40 border border-white/5 rounded-[3.5rem] h-[400px] md:h-[500px] overflow-hidden">
            {/* Topographical stylized vector lines backing (Grid noise overlay) */}
            <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.02)_0%,transparent_75%)] pointer-events-none" />

            {/* Styled Map Contour representation circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-white/[0.015] rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] border border-white/[0.015] rounded-full pointer-events-none" />

            {/* Pins */}
            {pins.map((pin) => {
              const isActive = activePin === pin.id;
              return (
                <div
                  key={pin.id}
                  style={{ top: pin.top, left: pin.left }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  {/* Glowing core indicator */}
                  <button
                    onClick={() => setActivePin(pin.id)}
                    className="relative w-6 h-6 flex items-center justify-center cursor-none"
                    data-cursor="pointer"
                  >
                    <span className={`absolute inset-0 rounded-full bg-gold transition-all duration-300 ${
                      isActive ? 'animate-ping opacity-75 scale-150' : 'opacity-40'
                    }`} />
                    <span className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                      isActive ? 'bg-gold border-white scale-125' : 'bg-white/80 border-transparent'
                    }`} />
                  </button>
                  
                  {/* Small tag */}
                  <span className={`absolute left-8 top-1/2 -translate-y-1/2 text-[9px] uppercase tracking-widest font-black transition-all duration-300 ${
                    isActive ? 'text-gold' : 'text-zinc-500'
                  }`}>
                    {pin.region.split(',')[0]}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Right Side: Active Coordinates info card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <ScrollReveal direction="right" key={activePin} className="glass-card border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl backdrop-blur-md">
              <span className="text-[9px] uppercase tracking-widest text-gold font-bold mb-2 block">
                COORD: {pins[activePin].coord}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold uppercase font-serif tracking-widest text-white mb-2">
                {pins[activePin].region}
              </h3>
              <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold mb-6 block border-b border-white/5 pb-4">
                QUARRY: {pins[activePin].type}
              </span>
              <p className="text-zinc-400 text-xs leading-relaxed font-light mb-6">
                {pins[activePin].desc}
              </p>
              <div className="flex justify-between text-[9px] uppercase tracking-widest text-zinc-500 font-semibold border-t border-white/5 pt-4">
                <span>ELEVATION: {pins[activePin].elevation}</span>
                <span>STATUS: ACTIVE SOURCE</span>
              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
