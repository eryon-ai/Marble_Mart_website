import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hook to reset and refresh ScrollTrigger points on route transitions.
 * Prevents broken trigger offsets caused by mounting/unmounting page elements.
 */
export default function useScrollAnimation() {
  const location = useLocation();

  useEffect(() => {
    // Small timeout to allow DOM mounting and transitions to settle
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => clearTimeout(timer);
  }, [location]);
}
