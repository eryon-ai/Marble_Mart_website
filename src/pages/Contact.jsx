import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { m } from 'framer-motion';
import PageTransition from '@/layouts/PageTransition';
import { ScrollReveal, TextAnimate } from '@/components/animations';

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d779.2083329190899!2d77.1938521592272!3d28.460901835191862!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e1!3m2!1sen!2sin!4v1733127802495!5m2!1sen!2sin';

const LOCATIONS = [
  {
    label: 'Showroom — Chattarpur',
    address: 'Khasra No. 383, Near Shanidham Mandir, Shani Mandir Road, Main Chattarpur Road, New Delhi – 110074',
    type: 'showroom',
  },
  {
    label: 'Showroom — Kishangarh',
    address: 'Kishangarh, New Delhi',
    type: 'showroom',
  },
  {
    label: 'Factory — Abu Road',
    address: 'Abu Road, Rajasthan — State-of-the-art precision stone processing facility',
    type: 'factory',
  },
  {
    label: 'Factory — Behror',
    address: 'Delhi–Jaipur Highway, Behror, Rajasthan — Est. 1991',
    type: 'factory',
  },
];

/**
 * Premium Contact Inquiry page with pre-fill options and Google Maps embed.
 */
export default function Contact() {
  const [searchParams] = useSearchParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(() => {
    const subject = searchParams.get('subject');
    return subject
      ? `Dear Marble Mart,\n\nI would like to inquire about the ${subject} slab. Please provide availability and pricing details for a private viewing session.`
      : '';
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 1500);
  };

  return (
    <PageTransition>
      <Helmet>
        <title>MARBLE MART | Contact Us — New Delhi Showroom</title>
        <meta name="description" content="Visit Marble Mart's showrooms in Chattarpur & Kishangarh, New Delhi. Contact us at +91 99100 59659 or sanjeev9000@gmail.com for luxury marble inquiries." />
      </Helmet>

      <div className="pt-32 pb-24 relative z-10 bg-black text-white px-6 md:px-12 min-h-screen">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center mb-16">
            <ScrollReveal direction="fade">
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-semibold mb-4 block">
                Contact
              </span>
            </ScrollReveal>
            <TextAnimate
              text="Visit Our Showrooms"
              className="text-4xl md:text-6xl font-bold font-serif uppercase tracking-tight text-white mb-6"
            />
            <ScrollReveal direction="up" delay={0.2}>
              <p className="text-zinc-500 text-xs md:text-sm uppercase tracking-[0.2em] max-w-xl mx-auto leading-relaxed">
                Experience India&apos;s finest marble collection at our Chattarpur &amp; Kishangarh showrooms in New Delhi.
              </p>
            </ScrollReveal>
          </div>

          {/* Form + Info columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mt-12">

            {/* Left Form Card */}
            <div className="lg:col-span-7 bg-onyx/40 border border-white/5 rounded-[2.5rem] p-8 md:p-12">
              {submitSuccess ? (
                <m.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16 flex flex-col items-center gap-4"
                >
                  <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center text-gold text-2xl font-serif">✓</div>
                  <h3 className="text-xl font-serif uppercase text-white mt-4 tracking-widest">Inquiry Transmitted</h3>
                  <p className="text-zinc-500 text-xs max-w-sm mx-auto leading-relaxed">
                    A Marble Mart curator has been assigned to your request and will contact you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-6 border border-white/10 hover:border-gold px-6 py-2.5 rounded-full text-[9px] uppercase tracking-widest text-zinc-400 hover:text-white"
                  >
                    Send another message
                  </button>
                </m.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-widest text-zinc-500 font-semibold">Your name</label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        id="contact-name"
                        className="bg-white/[0.02] border border-white/5 focus:border-gold px-6 py-4 rounded-xl text-xs text-white outline-none transition-colors duration-300"
                        data-cursor="pointer"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase tracking-widest text-zinc-500 font-semibold">Email address</label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        id="contact-email"
                        className="bg-white/[0.02] border border-white/5 focus:border-gold px-6 py-4 rounded-xl text-xs text-white outline-none transition-colors duration-300"
                        data-cursor="pointer"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] uppercase tracking-widest text-zinc-500 font-semibold">Phone number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      id="contact-phone"
                      className="bg-white/[0.02] border border-white/5 focus:border-gold px-6 py-4 rounded-xl text-xs text-white outline-none transition-colors duration-300"
                      data-cursor="pointer"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] uppercase tracking-widest text-zinc-500 font-semibold">Project details</label>
                    <textarea
                      rows={6}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your residential or commercial masterpiece..."
                      className="bg-white/[0.02] border border-white/5 focus:border-gold px-6 py-4 rounded-xl text-xs text-white outline-none transition-colors duration-300 resize-none leading-relaxed"
                      data-cursor="pointer"
                    />
                  </div>

                  <button
                    type="submit"
                    id="contact-submit"
                    disabled={isSubmitting}
                    className="bg-white hover:bg-gold text-black font-semibold uppercase tracking-widest text-[10px] py-4 rounded-full transition-all duration-300 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Transmitting Inquiry...' : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Contact Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">

              {/* Phone & Email */}
              <ScrollReveal direction="up" className="border border-white/5 bg-onyx/20 rounded-[2rem] p-8 flex flex-col gap-4">
                <span className="text-[9px] uppercase tracking-widest text-gold font-bold">Direct Contact</span>
                <div className="flex flex-col gap-3 text-[11px] tracking-wider text-zinc-300 font-light">
                  <a href="tel:+919910059659" className="hover:text-gold transition-colors flex items-center gap-2">
                    <span className="text-gold text-base">📞</span> +91 99100 59659
                  </a>
                  <a href="tel:+919560158551" className="hover:text-gold transition-colors flex items-center gap-2">
                    <span className="text-gold text-base">📞</span> +91 95601 58551
                  </a>
                  <a href="mailto:sanjeev9000@gmail.com" className="hover:text-gold transition-colors flex items-center gap-2">
                    <span className="text-gold text-base">✉</span> sanjeev9000@gmail.com
                  </a>
                  <a href="mailto:bgaurav1@rediffmail.com" className="hover:text-gold transition-colors flex items-center gap-2">
                    <span className="text-gold text-base">✉</span> bgaurav1@rediffmail.com
                  </a>
                </div>
              </ScrollReveal>

              {/* Locations */}
              {LOCATIONS.map((loc, idx) => (
                <ScrollReveal
                  key={idx}
                  direction="up"
                  delay={0.08 * (idx + 1)}
                  className="border border-white/5 bg-onyx/20 rounded-[2rem] p-6 flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] uppercase tracking-widest font-bold ${loc.type === 'factory' ? 'text-amber-400' : 'text-gold'}`}>
                      {loc.type === 'factory' ? '🏭 Factory' : '🏛 Showroom'}
                    </span>
                  </div>
                  <p className="text-[10px] uppercase tracking-wider text-white font-semibold">{loc.label}</p>
                  <p className="text-[10px] tracking-wider text-zinc-400 font-light leading-relaxed">{loc.address}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Google Maps Embed */}
          <ScrollReveal direction="up" delay={0.15} className="mt-20">
            <div className="rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl">
              <div className="px-6 py-4 bg-onyx/60 flex items-center gap-3 border-b border-white/5">
                <span className="text-gold text-sm">📍</span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-zinc-400 font-semibold">Marble Mart Showroom — Chattarpur, New Delhi</span>
              </div>
              <div className="relative w-full" style={{ paddingBottom: '38%', minHeight: '280px' }}>
                <iframe
                  title="Marble Mart Showroom Location"
                  src={MAP_SRC}
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </PageTransition>
  );
}
