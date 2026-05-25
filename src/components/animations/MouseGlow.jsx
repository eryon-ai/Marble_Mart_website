import { useEffect, useRef, memo } from 'react';
import gsap from 'gsap';

/**
 * Backlit mouse-following ambient glow.
 * Creates an Onyx Royale glow panel backdrop when mouse hovers over sections or card grids.
 * Uses GSAP quickSetter for ultra-responsive rendering.
 */
function MouseGlow({ color = 'rgba(212, 175, 55, 0.09)' }) {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    const parent = glow?.parentElement;
    if (!glow || !parent) return;

    // Apply hardware-accelerated quick setters
    const xSetter = gsap.quickSetter(glow, 'x', 'px');
    const ySetter = gsap.quickSetter(glow, 'y', 'px');

    gsap.set(glow, { xPercent: -50, yPercent: -50, opacity: 0 });

    const handleMouseMove = (e) => {
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      xSetter(x);
      ySetter(y);
    };

    const handleMouseEnter = () => {
      gsap.to(glow, { opacity: 1, duration: 0.4, ease: 'power2.out' });
    };

    const handleMouseLeave = () => {
      gsap.to(glow, { opacity: 0, duration: 0.4, ease: 'power2.out' });
    };

    parent.addEventListener('mousemove', handleMouseMove, { passive: true });
    parent.addEventListener('mouseenter', handleMouseEnter);
    parent.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      parent.removeEventListener('mousemove', handleMouseMove);
      parent.removeEventListener('mouseenter', handleMouseEnter);
      parent.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none z-0 blur-[90px] mix-blend-screen"
      style={{
        background: `radial-gradient(circle, ${color} 0%, rgba(0, 0, 0, 0) 70%)`,
      }}
    />
  );
}

export default memo(MouseGlow);

