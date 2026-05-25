import { useQuery } from '@tanstack/react-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Mousewheel, EffectFade, Keyboard } from 'swiper/modules';
import { Helmet } from 'react-helmet-async';
import PageTransition from '@/layouts/PageTransition';
import { ScrollReveal, TextAnimate } from '@/components/animations';
import { api, optimizeImage } from '@/services';

// Swiper core styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

/**
 * Premium projects showcase page using Swiper.js for editorial slides.
 */
export default function Projects() {
  // Fetch projects data using React Query
  const { data: projectsList = [], isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: api.getProjects,
  });

  if (isLoading) {
    return (
      <PageTransition>
        <div className="pt-40 pb-24 min-h-screen flex items-center justify-center bg-black">
          <div className="text-zinc-500 uppercase tracking-[0.3em] text-xs animate-pulse">
            Loading architectural portfolio...
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <Helmet>
        <title>MARBLE MART | Architectural Showcase Portfolio</title>
        <meta name="description" content="Witness the intersection of timeless marble craftsmanship and modern residential and commercial design." />
      </Helmet>

      <div className="pt-32 pb-24 relative z-10 bg-black min-h-screen">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10">
          <ScrollReveal direction="left">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-semibold mb-4 block">
              Portfolio
            </span>
          </ScrollReveal>
          <TextAnimate
            text="Architectural Excellence"
            className="text-4xl md:text-6xl font-bold font-serif uppercase tracking-tight text-white mb-6"
          />
        </div>

        {/* Projects Swiper Slider */}
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Swiper
            modules={[Navigation, Pagination, Mousewheel, EffectFade, Keyboard]}
            effect="fade"
            speed={900}
            mousewheel={{ forceToAxis: true }}
            keyboard={{ enabled: true }}
            pagination={{ clickable: true }}
            className="rounded-[3rem] border border-white/5 bg-onyx/40 overflow-hidden shadow-2xl relative"
          >
            {projectsList.map((project) => (
              <SwiperSlide key={project.id} className="relative min-h-[600px] lg:h-[700px] flex items-center p-8 md:p-16">
                
                {/* Background image overlay */}
                <div className="absolute inset-0 w-full h-full pointer-events-none">
                  <img
                    src={optimizeImage(project.image, { width: 1800 })}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-20 scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>

                {/* Slides Main details */}
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full h-full">
                  
                  {/* Left content description column */}
                  <div className="lg:col-span-7 flex flex-col gap-6">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">
                      {project.type} — {project.year}
                    </span>
                    
                    <h3 className="text-3xl md:text-5xl font-black font-serif uppercase tracking-widest text-white leading-tight">
                      {project.title}
                    </h3>
                    
                    <p className="text-zinc-400 text-xs md:text-sm leading-relaxed max-w-xl font-light uppercase tracking-[0.1em]">
                      {project.description}
                    </p>

                    {/* Metadata boxes */}
                    <div className="grid grid-cols-2 gap-4 border-t border-b border-white/5 py-6 my-4 text-[10px] uppercase tracking-widest text-zinc-500">
                      <div>
                        <span className="text-[9px] text-zinc-600 block mb-1">LOCATION</span>
                        <span className="text-zinc-300 font-medium">{project.location}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-zinc-600 block mb-1">MARBLE USED</span>
                        <span className="text-gold font-medium">{project.marbleUsed}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right side gallery preview column */}
                  <div className="lg:col-span-5 hidden lg:flex flex-col gap-6">
                    <span className="text-[9px] uppercase tracking-widest text-zinc-600">Project Slabs Details</span>
                    <div className="grid grid-cols-3 gap-4">
                      {project.gallery.map((img, idx) => (
                        <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-white/5 hover:border-gold/30 transition-colors duration-300">
                          <img
                            src={optimizeImage(img, { width: 300 })}
                            alt={`Preview ${idx + 1}`}
                            className="w-full h-full object-cover opacity-60 hover:opacity-100 hover:scale-105 transition-all duration-500"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </PageTransition>
  );
}
