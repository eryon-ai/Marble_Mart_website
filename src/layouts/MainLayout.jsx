import { useState } from 'react';
import { Navbar, Footer } from '@/components/layout';
import { CustomCursor, LoadingScreen, ScrollProgress } from '@/components/common';
import { FloatingParticles } from '@/components/animations';
import { useLenis, useScrollAnimation } from '@/hooks';
import { AnimatePresence } from 'framer-motion';

/**
 * Main Layout containing the premium brand shell, custom cursor, smooth scrolling, and navigation headers.
 */
export default function MainLayout({ children }) {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('marble_mart_visited') !== 'true';
    }
    return true;
  });

  // Initialize Lenis scroll and GSAP trigger refresh hooks
  useLenis();
  useScrollAnimation();

  const handleLoadingComplete = () => {
    sessionStorage.setItem('marble_mart_visited', 'true');
    setIsLoading(false);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen bg-black text-ivory font-sans overflow-x-hidden selection:bg-gold selection:text-black">
          {/* Luxury marble noise overlay */}
          <div className="marble-overlay" />

          {/* Floating background crystalline particles */}
          <FloatingParticles />

          {/* Top scroll tracker */}
          <ScrollProgress />

          {/* Mouse trailing pointer */}
          <CustomCursor />

          {/* Transparent blur navigation */}
          <Navbar />

          {/* Main viewport */}
          <main className="relative z-10 w-full min-h-screen">
            {children}
          </main>

          {/* Premium Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}
