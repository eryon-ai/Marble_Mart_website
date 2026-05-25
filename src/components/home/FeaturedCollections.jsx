import { ScrollReveal, MouseGlow } from '@/components/animations';
import { optimizeImage } from '@/services';
import { Link } from 'react-router-dom';

/**
 * Featured collection cards grid.
 * Integrates backlit golden MouseGlow and premium card transition overlays.
 */
export default function FeaturedCollections({ collections }) {
  // Select featured elements (up to 4)
  const featured = collections.filter(c => c.featured).slice(0, 4);

  return (
    <section className="py-32 px-6 md:px-12 bg-black relative z-10 overflow-hidden">
      {/* Backlit golden glow following mouse within section */}
      <MouseGlow color="rgba(212, 175, 55, 0.09)" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <ScrollReveal direction="left">
              <p className="uppercase tracking-[0.45em] text-[10px] md:text-xs text-gold font-medium mb-4">
                Exclusive Slabs
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="text-3xl md:text-6xl font-bold font-serif uppercase leading-none text-white">
                Luxury
                <br />
                Collections
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal direction="right" delay={0.2}>
            <Link
              to="/collections"
              className="border border-white/10 hover:border-gold px-8 py-3.5 rounded-full text-[10px] uppercase tracking-widest bg-white/5 hover:bg-white hover:text-black transition-all duration-300 font-semibold inline-block light-sweep-hover"
              data-cursor="hover"
              data-cursor-text="VIEW ALL"
            >
              View All Slabs
            </Link>
          </ScrollReveal>
        </div>

        {/* Collections Slabs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((item, index) => (
            <ScrollReveal
              key={item.id}
              direction="up"
              delay={0.1 * index}
              className="group relative overflow-hidden rounded-[2.5rem] border border-white/5 bg-onyx/40 backdrop-blur-md h-[460px] transition-all duration-500 hover:border-gold/30 hover:shadow-2xl"
            >
              <Link to={`/collections?category=${item.slug}`} className="block w-full h-full">
                <img
                  src={optimizeImage(item.image, { width: 600 })}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] opacity-50 group-hover:opacity-70"
                />

                {/* Cover overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent transition-all duration-500 group-hover:opacity-95" />

                {/* Light Sweep overlay on hover */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

                {/* Footer details card */}
                <div className="absolute bottom-0 left-0 w-full p-8 z-10 flex flex-col justify-end min-h-[140px]">
                  <span className="text-[9px] uppercase tracking-widest text-gold mb-2 block font-medium">
                    0{index + 1} / CATEGORY
                  </span>
                  <h3 className="text-xl font-bold uppercase tracking-widest text-white mb-3 group-hover:text-gold transition-colors duration-300">
                    {item.name}
                  </h3>
                  
                  {/* Sliding reveal text details */}
                  <p className="text-zinc-400 text-xs leading-relaxed opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto overflow-hidden transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                    {item.description}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
