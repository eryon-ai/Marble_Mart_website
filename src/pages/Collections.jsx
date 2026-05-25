import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import PageTransition from '@/layouts/PageTransition';
import { ScrollReveal, TextAnimate } from '@/components/animations';
import { api, optimizeImage } from '@/services';

/**
 * Collections Page with category filtering, search, and dynamic item cards.
 */
export default function Collections() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Category filter state synced with URL search params
  const activeCategory = searchParams.get('category') || 'all';

  // React Query data fetching
  const { data: marbles = [], isLoading: loadingMarbles } = useQuery({
    queryKey: ['marbles'],
    queryFn: api.getMarbles
  });

  const { data: collections = [] } = useQuery({
    queryKey: ['collections'],
    queryFn: api.getCollections
  });

  // Handle category selector changes
  const handleCategoryChange = (slug) => {
    if (slug === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams);
  };

  // Filter logic
  const filteredMarbles = marbles.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.collectionSlug === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.color.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.origin.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <PageTransition>
      <div className="pt-32 pb-24 min-h-screen relative z-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <ScrollReveal direction="fade">
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-semibold mb-4 block">
                Exclusive Slabs
              </span>
            </ScrollReveal>
            <TextAnimate
              text="Our Collections"
              className="text-4xl md:text-7xl font-bold font-serif uppercase tracking-tight text-white mb-6"
            />
            <ScrollReveal direction="up" delay={0.3}>
              <p className="text-zinc-500 text-xs md:text-sm uppercase tracking-[0.2em] max-w-xl mx-auto leading-relaxed">
                Browse our hand-selected slabs sourced from Italy, Spain, and around the globe.
              </p>
            </ScrollReveal>
          </div>

          {/* Search and Filters Layout */}
          <div className="flex flex-col gap-8 mb-16">
            
            {/* Search Bar */}
            <ScrollReveal direction="up" delay={0.4} className="w-full max-w-md mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name, color, origin..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-onyx border border-white/5 hover:border-white/10 focus:border-gold rounded-full px-6 py-4 pl-12 text-sm text-white outline-none transition-all duration-300"
                  data-cursor="pointer"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
              </div>
            </ScrollReveal>

            {/* Filter Tags */}
            <ScrollReveal direction="up" delay={0.5} className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => handleCategoryChange('all')}
                className={`px-5 py-2.5 rounded-full text-[10px] uppercase tracking-[0.15em] font-semibold border transition-all duration-300 ${
                  activeCategory === 'all'
                    ? 'bg-gold border-gold text-black'
                    : 'bg-white/5 border-white/5 hover:border-white/20 text-zinc-400 hover:text-white'
                }`}
                data-cursor="hover"
              >
                All Slabs
              </button>
              {collections.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`px-5 py-2.5 rounded-full text-[10px] uppercase tracking-[0.15em] font-semibold border transition-all duration-300 ${
                    activeCategory === cat.slug
                      ? 'bg-gold border-gold text-black'
                      : 'bg-white/5 border-white/5 hover:border-white/20 text-zinc-400 hover:text-white'
                  }`}
                  data-cursor="hover"
                >
                  {cat.name}
                </button>
              ))}
            </ScrollReveal>

          </div>

          {/* Slabs Grid */}
          {loadingMarbles ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-onyx/40 border border-white/5 rounded-[2rem] h-[400px] animate-pulse flex flex-col justify-end p-8 gap-4">
                  <div className="h-6 bg-white/5 rounded w-1/2" />
                  <div className="h-4 bg-white/5 rounded w-1/3" />
                </div>
              ))}
            </div>
          ) : (
            <m.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredMarbles.map((item) => (
                  <m.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative overflow-hidden rounded-[2.5rem] border border-white/5 bg-onyx h-[400px]"
                  >
                    <Link to={`/collections/${item.slug}`} className="block w-full h-full">
                      <img
                        src={optimizeImage(item.image, { width: 800 })}
                        alt={item.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70"
                      />

                      {/* Hover gradients */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

                      {/* Card Content */}
                      <div className="absolute bottom-0 left-0 w-full p-8 z-10">
                        <span className="text-[9px] uppercase tracking-widest text-gold mb-2 block">
                          {item.origin}
                        </span>
                        <h3 className="text-2xl font-bold uppercase tracking-wider text-white mb-2 group-hover:text-gold transition-colors duration-300">
                          {item.name}
                        </h3>
                        <p className="text-zinc-400 text-xs tracking-widest uppercase font-light">
                          {item.color} — {item.finish}
                        </p>
                      </div>
                    </Link>
                  </m.div>
                ))}
              </AnimatePresence>
            </m.div>
          )}

          {/* Empty State */}
          {!loadingMarbles && filteredMarbles.length === 0 && (
            <ScrollReveal direction="fade" className="text-center py-20">
              <p className="text-zinc-500 text-sm uppercase tracking-widest">
                No matching luxury slabs found.
              </p>
            </ScrollReveal>
          )}

        </div>
      </div>
    </PageTransition>
  );
}

