import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Custom hook to apply parallax scroll effects to elements using GSAP.
 * @param {number} speed - The parallax intensity (positive or negative)
 * @returns {React.RefObject} Ref to attach to the parallax element
 */
export default function useParallax(speed = 0.15) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Calculate displacement
    const yVal = speed * 150;

    const animation = gsap.fromTo(
      element,
      { y: -yVal },
      {
        y: yVal,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );

    return () => {
      if (animation) animation.kill();
    };
  }, [speed]);

  return elementRef;
}
