import { ScrollReveal, ImageRevealMask } from '@/components/animations';

/**
 * Editorial-style asymmetric showcase of marble-clad luxury architecture.
 */
export default function ArchitectureShowcase() {
  const image1 = '/img/manufacture.jpeg';
  const image2 = '/img/factory.jpg';

  return (
    <section className="py-36 px-6 md:px-12 bg-black relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Subheader */}
        <div className="mb-24 text-center md:text-left">
          <ScrollReveal direction="left">
            <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-4 block">
              Architectural Commission
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <h2 className="text-3xl md:text-6xl font-bold font-serif uppercase tracking-tight text-white leading-none">
              Immersive Spatial Curation
            </h2>
          </ScrollReveal>
        </div>

        {/* Asymmetrical Grid Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Massive Image Frame */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
              <ImageRevealMask
                src={image1}
                alt="Marble Mart Abu Road Processing Facility"
                direction="left"
                containerClassName="h-[350px] md:h-[550px]"
              />
            </div>
            
            <ScrollReveal direction="up" className="max-w-xl pl-4">
              <span className="text-[9px] uppercase tracking-widest text-gold font-semibold mb-2 block">
                01 / ABU ROAD FACILITY
              </span>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-4">
                Precision Slab Processing
              </h3>
              <p className="text-zinc-500 text-xs leading-relaxed font-light">
                Our Abu Road processing plant employs cutting-edge Italian diamond wire saws and automated epoxy lines to treat, reinforce, and polish the most delicate imported marble blocks to high perfection.
              </p>
            </ScrollReveal>
          </div>

          {/* Right Column: Offset Content with small offset Image */}
          <div className="lg:col-span-5 flex flex-col gap-16 lg:pt-24">
            <ScrollReveal direction="right" className="border-l border-white/5 pl-8 flex flex-col gap-6">
              <span className="text-[9px] uppercase tracking-widest text-gold font-semibold">
                THE STONE PRINCIPLE
              </span>
              <h4 className="text-2xl md:text-3xl font-bold font-serif uppercase tracking-widest text-white leading-relaxed">
                "Metamorphic structures designed for physical durability."
              </h4>
              <p className="text-zinc-500 text-xs leading-relaxed font-light">
                Stone is not a cladding material; it is a structural statement of geological permanence. We align vein weights and densities to ensure continuous layouts.
              </p>
            </ScrollReveal>

            {/* Smaller offset image with mask */}
            <div className="rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl">
              <ImageRevealMask
                src={image2}
                alt="Marble Mart Behror Production Facility"
                direction="up"
                containerClassName="h-[280px] md:h-[380px]"
              />
            </div>

            <ScrollReveal direction="up" className="pl-4">
              <span className="text-[9px] uppercase tracking-widest text-gold font-semibold mb-2 block">
                02 / BEHROR FACILITY
              </span>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-4">
                State-of-the-Art Production
              </h3>
              <p className="text-zinc-500 text-xs leading-relaxed font-light">
                Since 1991, our Behror facility has been processing world-class Indian granites and marbles, producing highly calibrated tiles and custom slabs for export worldwide.
              </p>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
