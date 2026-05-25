import { ScrollReveal } from '@/components/animations';
import { projects } from '@/data';
import { optimizeImage } from '@/services';
import { Link } from 'react-router-dom';

/**
 * Editorial-style projects portfolio section for the homepage.
 * Renders featured commissions with high-contrast masks and action links.
 */
export default function HomeProjects() {
  return (
    <section className="py-36 px-6 md:px-12 bg-zinc-950 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24">
          <div>
            <ScrollReveal direction="left">
              <span className="text-[10px] uppercase tracking-[0.45em] text-gold font-bold mb-4 block">
                Showcase Portfolio
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="text-3xl md:text-6xl font-bold font-serif uppercase tracking-tight text-white leading-none">
                Featured Commissions
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal direction="right" delay={0.2}>
            <Link
              to="/projects"
              className="border border-white/10 hover:border-gold px-8 py-3.5 rounded-full text-[10px] uppercase tracking-widest bg-white/5 hover:bg-white hover:text-black transition-all duration-300 font-semibold inline-block light-sweep-hover"
              data-cursor="hover"
              data-cursor-text="PORTFOLIO"
            >
              All Projects
            </Link>
          </ScrollReveal>
        </div>

        {/* Asymmetrical Projects List layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const isOffset = index % 3 === 1; // offset the middle card downwards for asymmetry
            return (
              <ScrollReveal
                key={project.id}
                direction="up"
                delay={0.1 * index}
                className={`group relative overflow-hidden rounded-[2.5rem] border border-white/5 bg-onyx h-[480px] hover:border-gold/25 transition-all duration-500 hover:shadow-2xl ${
                  isOffset ? 'lg:translate-y-12' : ''
                }`}
              >
                <Link to="/projects" className="block w-full h-full">
                  <img
                    src={optimizeImage(project.image, { width: 800 })}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Luxury gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
                  
                  {/* Information Overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-8 z-10">
                    <span className="text-[9px] uppercase tracking-widest text-gold mb-2 block font-semibold">
                      {project.type} — {project.year}
                    </span>
                    <h3 className="text-2xl font-bold uppercase tracking-wider text-white mb-4 group-hover:text-gold transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-xs leading-relaxed font-light mb-6 opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto overflow-hidden transition-all duration-500">
                      {project.description.slice(0, 110)}...
                    </p>
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold border-t border-white/5 pt-4 block">
                      LOCATION: {project.location.split(',')[0]}
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
