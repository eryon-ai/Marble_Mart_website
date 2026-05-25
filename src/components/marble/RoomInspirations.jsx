import { useState } from 'react';
import { ScrollReveal } from '@/components/animations';
import { optimizeImage } from '@/services';

/**
 * Architectural room configurations slider.
 * Allows users to preview the marble inside high-end environments (Kitchen, Bath, Lobby).
 */
export default function RoomInspirations({ name }) {
  const [activeRoom, setActiveRoom] = useState(0);

  const rooms = [
    {
      label: 'Gourmet Kitchen Island',
      type: 'BOOKMATCHED SLAB SURFACE',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop',
      desc: `Wrapping the central kitchen island block in ${name} establishes a powerful visual sculpture that forms the anchor of gourmet culinary spaces.`,
    },
    {
      label: 'Master Wellness Bathroom',
      type: 'WALL CLADDING & FLOORS',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
      desc: `Slabs of ${name} lining the walk-in shower walls provide a continuous vein waterfall pattern that creates an immersive private spa aesthetic.`,
    },
    {
      label: 'Fireplace Hearth Lobby',
      type: 'FLOOR-TO-CEILING FACADE',
      image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop',
      desc: `A floor-to-ceiling fireplace mantle clad in ${name} commands attention, reflecting natural light beams and indirect LED glow profiles.`,
    },
  ];

  return (
    <section className="py-36 px-6 md:px-12 bg-zinc-950 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Title block */}
        <div className="text-center">
          <ScrollReveal direction="fade">
            <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-4 block">
              Spatial Concept
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-bold font-serif uppercase tracking-tight text-white mb-6">
              Room Inspirations
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <p className="max-w-xl mx-auto text-zinc-500 text-xs md:text-sm tracking-widest uppercase leading-relaxed font-light">
              Witness how nature’s textures translate inside modern residential layouts.
            </p>
          </ScrollReveal>
        </div>

        {/* Configurations selector split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Image display frame with zoom transition */}
          <div className="lg:col-span-7 relative group rounded-[3rem] overflow-hidden border border-white/5 bg-onyx shadow-2xl h-[350px] md:h-[500px]">
            {rooms.map((room, idx) => (
              <img
                key={idx}
                src={optimizeImage(room.image, { width: 1200 })}
                alt={room.label}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1s] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  activeRoom === idx ? 'opacity-55 scale-100 group-hover:scale-105' : 'opacity-0 scale-105 pointer-events-none'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            
            {/* Info details overlay card */}
            <div className="absolute bottom-8 left-8 right-8 z-10">
              <span className="text-[9px] uppercase tracking-widest text-gold mb-1 block">
                {rooms[activeRoom].type}
              </span>
              <h3 className="text-2xl font-bold uppercase tracking-wider text-white mb-3">
                {rooms[activeRoom].label}
              </h3>
              <p className="text-zinc-300 text-xs leading-relaxed max-w-lg font-light">
                {rooms[activeRoom].desc}
              </p>
            </div>
          </div>

          {/* Right Column: Thumbnail Selectors */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-bold mb-2 block border-b border-white/5 pb-2">
              ENVIRONMENT SELECTORS
            </span>

            {rooms.map((room, idx) => {
              const isActive = activeRoom === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveRoom(idx)}
                  className={`group flex items-center gap-6 border rounded-[2rem] p-5 cursor-none transition-all duration-300 ${
                    isActive
                      ? 'border-gold bg-gold/[0.03] shadow-lg'
                      : 'border-white/5 hover:border-white/20 bg-white/[0.01]'
                  }`}
                  data-cursor="pointer"
                >
                  {/* Circular visual icon with miniature image */}
                  <div className="w-16 h-16 rounded-full overflow-hidden border border-white/15 flex-shrink-0 relative">
                    <img
                      src={optimizeImage(room.image, { width: 150 })}
                      alt={room.label}
                      className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <h3 className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                      isActive ? 'text-gold' : 'text-zinc-400 group-hover:text-white'
                    }`}>
                      {room.label}
                    </h3>
                    <span className="text-[9px] uppercase tracking-widest text-zinc-600 block mt-1 font-semibold">
                      {room.type}
                    </span>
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
