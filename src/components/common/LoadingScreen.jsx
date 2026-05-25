import { useEffect, useState, memo } from 'react';
import { m } from 'framer-motion';

/**
 * Cinematic full-screen introductory brand screen with counting counter and slide-up exit.
 */
function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1800; // 1.8 seconds loading experience
    const intervalTime = 30;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 400); // Small pause for completeness
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <m.div
      initial={{ opacity: 1, y: 0 }}
      exit={{
        y: '-100%',
        transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] } // Smooth structural pull up
      }}
      className="fixed inset-0 w-full h-full bg-black z-[10000] flex flex-col justify-between p-8 md:p-16 select-none"
    >
      {/* Top Header */}
      <div className="flex justify-between items-start text-[10px] md:text-xs text-zinc-500 uppercase tracking-[0.3em]">
        <span>MARBLE MART — ARCHITECTURAL STONE</span>
        <span>EST. 2011</span>
      </div>

      {/* Middle Brand Mark */}
      <div className="flex flex-col items-center text-center">
        <m.h1 
          className="text-4xl md:text-7xl font-black uppercase tracking-[0.4em] text-shimmer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          Marble Mart
        </m.h1>
        <m.p 
          className="text-zinc-500 text-[10px] md:text-xs uppercase tracking-[0.5em] mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Immersive Luxury Showcase
        </m.p>
      </div>

      {/* Bottom Progress Tracker */}
      <div className="flex justify-between items-end">
        <div className="w-[120px] md:w-[200px] bg-white/10 h-[1.5px] mb-3 relative overflow-hidden rounded-full">
          <div 
            className="absolute left-0 top-0 h-full bg-gold transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="text-5xl md:text-8xl font-thin font-serif text-zinc-300 tracking-tighter tabular-nums leading-none">
          {Math.floor(progress).toString().padStart(3, '0')}
        </div>
      </div>
    </m.div>
  );
}

export default memo(LoadingScreen);

