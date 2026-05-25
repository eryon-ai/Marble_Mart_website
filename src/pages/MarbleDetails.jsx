import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import PageTransition from '@/layouts/PageTransition';
import { ScrollReveal } from '@/components/animations';
import {
  DetailHero,
  TextureVisualizer,
  LightingSimulator,
  SpecsAnimator,
  RoomInspirations,
} from '@/components/marble';
import { api, optimizeImage } from '@/services';

/**
 * Single Marble Detail Experience page.
 * Orchestrates a Tesla-style stone configurator and Apple-style technical comparisons.
 */
export default function MarbleDetails() {
  const { slug } = useParams();

  // Load active marble details
  const { data: marble, isLoading, error } = useQuery({
    queryKey: ['marble', slug],
    queryFn: () => api.getMarbleBySlug(slug),
  });

  // Load all marbles for related slabs carousel
  const { data: allMarbles = [] } = useQuery({
    queryKey: ['marbles'],
    queryFn: api.getMarbles,
  });

  if (isLoading) {
    return (
      <PageTransition>
        <div className="pt-40 pb-24 min-h-screen flex items-center justify-center bg-black">
          <div className="text-zinc-500 uppercase tracking-[0.3em] text-xs animate-pulse">
            Loading luxury slab details...
          </div>
        </div>
      </PageTransition>
    );
  }

  if (error || !marble) {
    return (
      <PageTransition>
        <div className="pt-40 pb-24 min-h-screen flex flex-col items-center justify-center gap-6 bg-black">
          <h2 className="text-2xl font-serif uppercase tracking-widest text-zinc-400">Slab Not Found</h2>
          <Link to="/collections" className="text-gold border-b border-gold pb-1 text-xs uppercase tracking-widest">
            Back to Collections
          </Link>
        </div>
      </PageTransition>
    );
  }

  // Filter related items (exclude current item)
  const relatedMarbles = allMarbles
    .filter((m) => m.collectionSlug === marble.collectionSlug && m.id !== marble.id)
    .slice(0, 3);

  return (
    <PageTransition>
      <Helmet>
        <title>{`MARBLE MART | ${marble.name} - Luxury Stone Slabs`}</title>
        <meta name="description" content={`Discover ${marble.name} marble from ${marble.origin}. Ideal for high-end interior architecture and custom villas.`} />
      </Helmet>

      <div className="bg-black min-h-screen text-white relative z-10">
        
        {/* 1. Cinematic Hero Block */}
        <DetailHero marble={marble} />

        {/* Floating Back to Slabs Navigation */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative -top-12 z-20">
          <ScrollReveal direction="left">
            <Link
              to="/collections"
              className="inline-flex items-center gap-3 text-zinc-500 hover:text-white transition-colors duration-300 text-[10px] uppercase tracking-widest font-semibold"
              data-cursor="hover"
            >
              <ArrowLeft className="w-4 h-4 text-gold" /> Back to Collections
            </Link>
          </ScrollReveal>
        </div>

        {/* 2. Texture Inspection & Finish Selector */}
        <section className="py-24 px-6 md:px-12 bg-black relative z-10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Visualizer card on left */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="fade">
                <TextureVisualizer image={marble.image} />
              </ScrollReveal>
            </div>

            {/* Configurator description details on right */}
            <div className="lg:col-span-5 flex flex-col gap-6 lg:pt-12">
              <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold block">
                Texture Inspection
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-serif uppercase tracking-tight text-white leading-none">
                Slab Finishes
              </h2>
              <p className="text-zinc-500 text-xs md:text-sm leading-relaxed font-light uppercase tracking-[0.1em]">
                Interact with the magnifier lens to examine crystalline grids and quartz density. Toggle the buttons below the image to configure the finish.
              </p>
              <div className="flex flex-col gap-3 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold border-t border-white/5 pt-6 mt-4">
                <div className="flex justify-between py-1.5 border-b border-white/[0.03]">
                  <span>Vitrification rating</span>
                  <span className="text-white">Class A</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span>Vein pattern orientation</span>
                  <span className="text-gold">Bookmatchable</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 3. Color Temperature Lighting Simulator */}
        <LightingSimulator image={marble.image} />

        {/* 4. Animated Specifications sheet */}
        <SpecsAnimator specifications={marble.specifications} />

        {/* 5. Spatial Room Inspirations */}
        <RoomInspirations name={marble.name} />

        {/* 6. CTA Booking release */}
        <section className="py-32 px-6 bg-black relative z-10 border-t border-white/5">
          <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-8">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold">
              Reserve Release
            </span>
            <h2 className="text-4xl md:text-6xl font-serif uppercase tracking-tight text-white leading-tight font-bold">
              Secure This Block
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm tracking-[0.2em] max-w-xl mx-auto leading-relaxed uppercase font-light">
              Submit a request for a private physical showroom viewing or acquire detailed slab layout diagrams.
            </p>
            <Link
              to={`/contact?subject=Inquiry for slab ${encodeURIComponent(marble.name)}`}
              className="bg-gold hover:bg-white text-black font-bold px-10 py-4.5 rounded-full text-[10px] uppercase tracking-[0.2em] transition-all duration-300 light-sweep-hover shadow-2xl"
              data-cursor="hover"
            >
              Request Private Curation
            </Link>
          </div>
        </section>

        {/* 7. Related Slabs Showcase */}
        {relatedMarbles.length > 0 && (
          <section className="py-24 px-6 md:px-12 bg-zinc-950 relative z-10 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
              <ScrollReveal direction="up" className="mb-16 text-center">
                <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold mb-4 block">
                  Curation
                </span>
                <h3 className="text-2xl md:text-3xl font-bold font-serif uppercase tracking-widest text-white">
                  Related Slabs
                </h3>
              </ScrollReveal>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedMarbles.map((item, index) => (
                  <ScrollReveal
                    key={item.id}
                    direction="up"
                    delay={0.1 * index}
                    className="group relative overflow-hidden rounded-[2.5rem] border border-white/5 bg-onyx h-[300px]"
                  >
                    <Link to={`/collections/${item.slug}`} className="block w-full h-full">
                      <img
                        src={optimizeImage(item.image, { width: 600 })}
                        alt={item.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-50 group-hover:opacity-75"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                      <div className="absolute bottom-0 left-0 w-full p-8 z-10">
                        <span className="text-[9px] uppercase tracking-widest text-gold mb-1 block">
                          {item.origin}
                        </span>
                        <h4 className="text-lg font-bold uppercase tracking-wider text-white group-hover:text-gold transition-colors duration-300">
                          {item.name}
                        </h4>
                      </div>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>
        )}

      </div>
    </PageTransition>
  );
}
