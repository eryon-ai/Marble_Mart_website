import { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { X, ChevronLeft, ChevronRight, Maximize2, BookOpen, Layers } from 'lucide-react';
import { m, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import PageTransition from '@/layouts/PageTransition';
import { ScrollReveal, TextAnimate } from '@/components/animations';
import { api } from '@/services';
import { getBlurPlaceholder, optimizeImage } from '@/services/cloudinary';

/**
 * High-performance Gallery Card.
 * Manages hover video playback, blur-up loading states, and parallax scales.
 */
function GalleryCard({ item, onClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const [highResLoaded, setHighResLoaded] = useState(false);
  const videoRef = useRef(null);

  // Play/pause hover video loop
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !item.video) return;

    if (isHovered) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Prevent standard browser abort error logs on quick exits
        });
      }
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isHovered, item.video]);

  return (
    <m.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative overflow-hidden rounded-[2.5rem] border border-white/5 bg-onyx/40 cursor-none break-inside-avoid shadow-lg ${item.aspect}`}
    >
      {/* 1. Low-res blurred placeholder */}
      {!highResLoaded && (
        <img
          src={getBlurPlaceholder(item.image)}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover filter blur-xl scale-105 pointer-events-none"
        />
      )}

      {/* 2. High-res optimized image */}
      <img
        src={optimizeImage(item.image, { width: 800 })}
        alt={item.title}
        onLoad={() => setHighResLoaded(true)}
        className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1s] ease-[cubic-bezier(0.16,1,0.3,1)] opacity-50 ${
          highResLoaded ? 'opacity-50' : 'opacity-0'
        }`}
        loading="lazy"
      />

      {/* 3. Looping video overlay on hover */}
      {item.video && (
        <video
          ref={videoRef}
          src={item.video}
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-500 z-[1] ${
            isHovered ? 'opacity-80' : 'opacity-0'
          }`}
        />
      )}

      {/* Glass overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[2]" />

      {/* Hover details display */}
      <div className="absolute inset-0 p-8 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
        <div className="flex justify-end">
          <div className="w-10 h-10 rounded-full bg-gold/15 backdrop-blur-md border border-gold/40 flex items-center justify-center text-gold shadow-md">
            <Maximize2 className="w-4 h-4" />
          </div>
        </div>
        <div>
          <span className="text-[9px] uppercase tracking-widest text-gold mb-1 block">
            {item.category}
          </span>
          <h3 className="text-xl font-bold uppercase tracking-widest text-white font-serif">
            {item.title}
          </h3>
        </div>
      </div>
    </m.div>
  );
}

/**
 * Enterprise-level immersive gallery page.
 */
export default function Gallery() {
  const [activeTab, setActiveTab] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null); // index inside filtered list
  const [storytellingMode, setStorytellingMode] = useState(false);

  // Pagination states
  const [visibleCount, setVisibleCount] = useState(6);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const observerRef = useRef(null);

  // Load gallery items via React Query
  const { data: galleryItems = [], isLoading } = useQuery({
    queryKey: ['gallery'],
    queryFn: api.getGallery,
  });

  // Unique categories matching criteria
  const tabs = ['All', 'Villas', 'Kitchens', 'Bathrooms', 'Hotels', 'Commercial', 'Staircases', 'Luxury Walls'];

  // Filter gallery items by active category tab
  const filteredItems = galleryItems.filter(
    (item) => activeTab === 'All' || item.category === activeTab
  );

  // Paginated/visible items sliced from filtered array
  const paginatedItems = filteredItems.slice(0, visibleCount);

  // Infinite Scroll Trigger via Intersection Observer
  useEffect(() => {
    const observerTarget = observerRef.current;
    if (!observerTarget || filteredItems.length <= visibleCount) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isPageLoading) {
          setIsPageLoading(true);
          // Simulate latency
          setTimeout(() => {
            setVisibleCount((prev) => Math.min(filteredItems.length, prev + 6));
            setIsPageLoading(false);
          }, 850);
        }
      },
      { threshold: 0.1, rootMargin: '100px' }
    );

    observer.observe(observerTarget);
    return () => {
      if (observerTarget) observer.unobserve(observerTarget);
    };
  }, [filteredItems.length, visibleCount, isPageLoading]);

  // Keyboard navigation within fullscreen lightbox modal
  const handleNext = () => {
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxIndex]);

  const activeLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <PageTransition>
      <Helmet>
        <title>MARBLE MART | Luxury Stone Design Gallery</title>
        <meta name="description" content="Explore immersive interior layouts featuring premium marble installations, backlit onyx, and architectural travertine structures." />
      </Helmet>

      <div className="pt-32 pb-24 relative z-10 px-6 md:px-12 bg-black min-h-screen">
        <div className="max-w-7xl mx-auto">
          
          {/* Title Header */}
          <div className="text-center mb-16">
            <ScrollReveal direction="fade">
              <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-4 block">
                Visual Experience
              </span>
            </ScrollReveal>
            <TextAnimate
              text="Design Gallery"
              className="text-4xl md:text-7xl font-bold font-serif uppercase tracking-tight text-white mb-6"
            />
            <ScrollReveal direction="up" delay={0.1}>
              <p className="text-zinc-500 text-xs md:text-sm uppercase tracking-[0.2em] max-w-xl mx-auto leading-relaxed font-light">
                Immerse yourself inside bespoke villas, masterwork baths, and lobbies featuring our hand-crafted stone slabs.
              </p>
            </ScrollReveal>
          </div>

          {/* Animated Category Filtering Tabs */}
          <ScrollReveal direction="up" delay={0.2} className="flex flex-wrap justify-center gap-3 mb-16">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setLightboxIndex(null); // reset lightbox to prevent indexing errors
                  setVisibleCount(6); // reset pagination items count
                }}
                className={`px-5 py-2.5 rounded-full text-[9px] uppercase tracking-[0.2em] font-bold border transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-gold border-gold text-black shadow-lg'
                    : 'bg-white/5 border-white/5 hover:border-white/20 text-zinc-500 hover:text-white'
                }`}
                data-cursor="hover"
              >
                {tab}
              </button>
            ))}
          </ScrollReveal>

          {/* Masonry Columns Layout Grid */}
          {isLoading ? (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="bg-onyx/40 border border-white/5 rounded-3xl h-[300px] animate-pulse" />
              ))}
            </div>
          ) : (
            <m.div
              layout
              className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
            >
              <AnimatePresence mode="popLayout">
                {paginatedItems.map((item, index) => (
                  <GalleryCard
                    key={item.id}
                    item={item}
                    onClick={() => {
                      setLightboxIndex(index);
                      setStorytellingMode(false); // Reset storytelling mode on open
                    }}
                  />
                ))}
              </AnimatePresence>
            </m.div>
          )}

          {/* Intersection Observer target div */}
          <div ref={observerRef} className="w-full py-16 flex items-center justify-center">
            {isPageLoading && (
              <div className="flex flex-col items-center gap-3 animate-pulse">
                <div className="w-6 h-6 rounded-full border border-gold border-t-transparent animate-spin" />
                <span className="text-[8px] uppercase tracking-widest text-zinc-600 font-semibold">
                  Compiling stone layouts...
                </span>
              </div>
            )}
          </div>

          {/* Fullscreen Lightbox Modal */}
          <AnimatePresence>
            {activeLightboxItem && (
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 w-full h-full bg-black/95 z-[9999] flex items-center justify-center p-4 md:p-8"
              >
                {/* Close trigger mask overlay */}
                <div className="absolute inset-0 cursor-pointer" onClick={() => setLightboxIndex(null)} />

                {/* Close Button */}
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="absolute top-8 right-8 text-zinc-400 hover:text-white p-3 z-50 bg-white/5 rounded-full hover:scale-105 transition-all duration-300"
                  aria-label="Close Lightbox"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Left trigger */}
                <button
                  onClick={handlePrev}
                  className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-3 z-50 bg-white/5 rounded-full hover:scale-105 transition-all duration-300"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="w-6 h-6 text-gold" />
                </button>

                {/* Right trigger */}
                <button
                  onClick={handleNext}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-3 z-50 bg-white/5 rounded-full hover:scale-105 transition-all duration-300"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="w-6 h-6 text-gold" />
                </button>

                {/* Toggle Storytelling mode button */}
                <button
                  onClick={() => setStorytellingMode(!storytellingMode)}
                  className={`absolute top-8 left-8 p-3.5 rounded-full border text-[9px] uppercase tracking-widest font-bold z-50 flex items-center gap-2 transition-all duration-300 ${
                    storytellingMode
                      ? 'bg-gold border-gold text-black shadow-lg scale-105'
                      : 'bg-white/5 border-white/10 text-zinc-300 hover:text-white'
                  }`}
                  data-cursor="hover"
                >
                  {storytellingMode ? <Layers className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                  <span>{storytellingMode ? 'Media Layout' : 'Storytelling Mode'}</span>
                </button>

                {/* Lightbox Frame */}
                <m.div
                  key={activeLightboxItem.id}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative w-full max-w-6xl rounded-[2.5rem] bg-zinc-950 border border-white/5 shadow-2xl overflow-hidden z-10 transition-all duration-500 ${
                    storytellingMode ? 'grid grid-cols-1 md:grid-cols-2 min-h-[60vh] max-h-[85vh]' : 'max-h-[80vh] flex flex-col items-center p-8'
                  }`}
                >
                  {/* Left Column: Image / Media */}
                  <div className={`relative overflow-hidden flex items-center justify-center bg-black ${
                    storytellingMode ? 'w-full h-[280px] md:h-full' : 'max-h-[60vh] h-full'
                  }`}>
                    {activeLightboxItem.video ? (
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      >
                        <source src={activeLightboxItem.video} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={optimizeImage(activeLightboxItem.image, { width: 1400 })}
                        alt={activeLightboxItem.title}
                        className={`${
                          storytellingMode ? 'w-full h-full object-cover' : 'max-h-[55vh] object-contain rounded-xl'
                        }`}
                      />
                    )}
                    {storytellingMode && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-zinc-950/60 pointer-events-none" />
                    )}
                  </div>

                  {/* Right Column: Editorial story contents (Only in Storytelling Mode) */}
                  {storytellingMode ? (
                    <div className="p-8 md:p-16 flex flex-col justify-center overflow-y-auto max-h-[calc(85vh-280px)] md:max-h-full bg-zinc-950 border-l border-white/5 select-none">
                      <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-4">
                        {activeLightboxItem.category} — GEOLOGY CASE
                      </span>
                      <h4 className="text-3xl md:text-4xl font-bold font-serif uppercase tracking-widest text-white mb-6">
                        {activeLightboxItem.title}
                      </h4>
                      <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light mb-8 uppercase tracking-[0.1em]">
                        {activeLightboxItem.description}
                      </p>
                      
                      {/* Specifications Summary Sheet */}
                      <div className="flex flex-col gap-3 text-[9px] uppercase tracking-widest text-zinc-500 border-t border-b border-white/5 py-6 my-2">
                        <div className="flex justify-between">
                          <span>Spec Curation</span>
                          <span className="text-white font-medium">
                            {activeLightboxItem.category.includes('Onyx') ? 'Rare Translucent Onyx' : 
                             activeLightboxItem.category.includes('Granite') ? 'High-Density Granite' : 
                             'Premium Marble Slab'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Refinement Grade</span>
                          <span className="text-gold font-medium">
                            {activeLightboxItem.category.includes('Onyx') ? 'Illuminated Polish' : 'Class A Polished'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Origin Profile</span>
                          <span className="text-white font-medium">
                            {activeLightboxItem.category.includes('Imported') ? 'Global Reserves' : 'Indian Quarries'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Regular lightbox text details under image
                    <div className="text-center mt-6 max-w-xl">
                      <span className="text-[9px] uppercase tracking-widest text-gold font-bold">
                        {activeLightboxItem.category}
                      </span>
                      <h4 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-white mt-1">
                        {activeLightboxItem.title}
                      </h4>
                      <p className="text-zinc-500 text-[10px] md:text-xs mt-2 font-light leading-relaxed">
                        {activeLightboxItem.description}
                      </p>
                    </div>
                  )}
                </m.div>
              </m.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </PageTransition>
  );
}
