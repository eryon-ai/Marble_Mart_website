import { ScrollReveal } from '@/components/animations';
import { Link } from 'react-router-dom';

/**
 * Immersive Call-To-Action section for home footer transition.
 */
export default function HomeCTA() {
  return (
    <section className="py-44 px-6 md:px-12 bg-black relative z-10 overflow-hidden flex items-center justify-center min-h-[80vh]">
      {/* Dynamic ambient backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0%,transparent_65%)] pointer-events-none" />
      <div className="light-leak opacity-40 z-0" />

      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center gap-8">
        <ScrollReveal direction="fade">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold font-bold mb-2 block">
            Private Commissions
          </span>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="text-4xl md:text-7xl font-serif uppercase tracking-tight text-white leading-tight font-bold">
            Let’s Shape
            <span className="text-shimmer block mt-2">Geological Luxury</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <p className="max-w-xl mx-auto text-zinc-400 text-xs md:text-sm tracking-[0.2em] leading-relaxed uppercase font-light">
            Secure private showroom viewings, request custom slab configurations, or reserve exclusive quarry block releases.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3} className="mt-6">
          <Link
            to="/contact"
            className="bg-white text-black hover:bg-gold hover:scale-105 px-10 py-5 rounded-full text-[10px] uppercase tracking-[0.25em] font-bold transition-all duration-300 shadow-2xl light-sweep-hover inline-block"
            data-cursor="hover"
            data-cursor-text="INQUIRE"
          >
            Request Private Consultation
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
