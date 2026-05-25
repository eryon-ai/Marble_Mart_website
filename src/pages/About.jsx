import { Helmet } from 'react-helmet-async';
import PageTransition from '@/layouts/PageTransition';
import { ScrollReveal, TextAnimate, ParallaxImage } from '@/components/animations';

const stats = [
  { value: '35+', label: 'Years of Industry Excellence' },
  { value: '16+', label: 'Premium Corporate Clients' },
  { value: '6+', label: 'Global Export Countries' },
  { value: '100%', label: 'Quality Inspected Slabs' },
];

const facilities = [
  {
    title: 'Chattarpur Showroom',
    sub: 'New Delhi',
    desc: 'Our flagship Chattarpur experience center showcases the finest marbles sourced from across the globe. Walk through curated displays, feel the textures, and find the perfect stone for your interiors.',
    icon: '🏛',
  },
  {
    title: 'Kishangarh Showroom',
    sub: 'New Delhi',
    desc: 'A second premium retail destination offering a wide range of Indian and imported natural stones, granite, quartz, nano stone, and onyx collections.',
    icon: '🏛',
  },
  {
    title: 'Abu Road Factory',
    sub: 'Rajasthan',
    desc: 'State-of-the-art stone processing facility where raw stone is transformed into masterpieces. Using cutting-edge technology for precise cuts, flawless finishes, and unmatched durability.',
    icon: '🏭',
  },
  {
    title: 'Behror Factory',
    sub: 'Delhi–Jaipur Highway · Est. 1991',
    desc: 'Our heritage manufacturing line established in 1991, featuring in-house CNC carving, custom engraving, and end-to-end processing on the Delhi-Jaipur Highway.',
    icon: '🏭',
  },
];

/**
 * Editorial brand heritage and statistics page with authentic Marble Mart heritage.
 */
export default function About() {
  const storyImg = '/img/showroom.jpg';

  return (
    <PageTransition>
      <Helmet>
        <title>MARBLE MART | 35+ Years Heritage — New Delhi</title>
        <meta name="description" content="Marble Mart has an unparalleled legacy of providing the finest authentic Marble and Natural Stone since 1991. Showrooms in Chattarpur & Kishangarh, New Delhi. Factories in Abu Road & Behror." />
      </Helmet>

      <div className="pt-32 pb-24 relative z-10 bg-black text-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto">

          {/* Page Title */}
          <div className="mb-20">
            <ScrollReveal direction="left">
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-semibold mb-4 block">
                Heritage Since 1991
              </span>
            </ScrollReveal>
            <TextAnimate
              text="A Story Built In Stone"
              className="text-4xl md:text-7xl font-bold font-serif uppercase tracking-tight text-white mb-6"
            />
          </div>

          {/* About Bio Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <div>
              <ScrollReveal direction="up">
                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light uppercase tracking-[0.15em] border-l-2 border-gold pl-6 py-2">
                  Marble Mart has an unparalleled legacy of providing the finest calibre authentic Marble and Natural Stone from all around the world.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2} className="mt-6 flex flex-col gap-4 text-zinc-500 text-xs md:text-sm leading-relaxed">
                <p>
                  With 35+ years of industry experience, our commitment to quality, authenticity, and desire to bring you the best from around the world have made us pioneers in importing carefully curated premier quality marble — sourced directly from the quarry straight to your homes. Countries include Italy, Spain, Greece, Turkey, Brazil, Norway, and more.
                </p>
                <p>
                  Today, we supply high-end luxury architects, interior designers, and top developers like DLF, Tata, Godrej, Lalit, M3M, HDFC, GMR, and more with marble that serves as architectural masterpieces, transforming residential estates and five-star commercial hubs into spaces of cinematic beauty.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal direction="right" className="rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl">
              <ParallaxImage
                src={storyImg}
                alt="Marble Mart Showroom New Delhi"
                speed={0.06}
                containerClassName="h-[280px] md:h-[450px]"
              />
            </ScrollReveal>
          </div>

          {/* Statistical Boxes */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
            {stats.map((stat, idx) => (
              <ScrollReveal
                key={idx}
                direction="up"
                delay={0.1 * idx}
                className="border border-white/5 bg-onyx/40 rounded-[2rem] p-8 text-center hover:border-gold/20 transition-colors duration-300"
              >
                <h3 className="text-3xl md:text-5xl font-black font-serif text-white mb-2 tracking-tight">
                  {stat.value}
                </h3>
                <p className="text-[9px] text-zinc-500 uppercase tracking-widest">
                  {stat.label}
                </p>
              </ScrollReveal>
            ))}
          </div>

          {/* Facilities Grid */}
          <div className="mb-32">
            <ScrollReveal direction="fade" className="text-center mb-14">
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-semibold mb-3 block">Our Facilities</span>
              <h2 className="text-2xl md:text-4xl font-bold font-serif uppercase tracking-tight text-white">
                Showrooms &amp; Factories
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {facilities.map((fac, idx) => (
                <ScrollReveal
                  key={idx}
                  direction="up"
                  delay={0.1 * idx}
                  className="border border-white/5 bg-onyx/30 rounded-[2rem] p-8 hover:border-gold/20 transition-colors duration-300"
                >
                  <div className="text-3xl mb-4">{fac.icon}</div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-1">{fac.title}</h3>
                  <p className="text-[9px] uppercase tracking-wider text-gold mb-4 font-semibold">{fac.sub}</p>
                  <p className="text-zinc-400 text-xs leading-relaxed">{fac.desc}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Products Section */}
          <ScrollReveal direction="up" className="border border-white/5 bg-onyx/30 rounded-[3rem] p-8 md:p-16 mb-24">
            <span className="text-[9px] uppercase tracking-[0.2em] text-gold mb-4 block font-bold">One-Stop Solution</span>
            <h3 className="text-xl md:text-3xl font-bold font-serif uppercase tracking-widest text-white mb-6 leading-relaxed">
              Premium Range of Products
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6">
              {['Indian & Imported Granite', 'Italian-Imported Marble', 'Indian Marble', 'Nano Stone', 'Quartz', 'Onyx & Tiles'].map((p, i) => (
                <div key={i} className="border border-gold/20 rounded-xl px-4 py-3 text-[9px] uppercase tracking-wider text-zinc-300 text-center">
                  {p}
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Philosophy Statement */}
          <ScrollReveal direction="up" className="border border-white/5 bg-onyx/30 rounded-[3rem] p-8 md:p-16 text-center max-w-4xl mx-auto">
            <span className="text-[9px] uppercase tracking-[0.2em] text-gold mb-4 block font-bold">Our Philosophy</span>
            <h3 className="text-xl md:text-3xl font-bold font-serif uppercase tracking-widest text-white mb-6 leading-relaxed">
              &quot;We do not sell stone; we curate timeless elements of nature.&quot;
            </h3>
            <p className="text-zinc-500 text-xs leading-relaxed max-w-xl mx-auto font-light">
              With our own well-equipped manufacturing facility and in-house CNC carving and engraving, we deliver a complete, customisable stone solution for every project — from luxury villas to five-star hotels.
            </p>
          </ScrollReveal>

        </div>
      </div>
    </PageTransition>
  );
}
