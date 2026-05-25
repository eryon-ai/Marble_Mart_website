import { useEffect, useRef, memo } from 'react';
import gsap from 'gsap';
import { useCursor } from '@/hooks';

/**
 * Bespoke luxury mouse pointer trailing ring and dot.
 * Restores the original single-element design containing the central white/gold dot or text.
 * Powered by a high-performance GSAP ticker lerp loop for buttery-smooth 120fps updates.
 */
function CustomCursor() {
  const { type, text } = useCursor();
  const cursorRef = useRef(null);
  
  // Track mouse coordinates outside of React state to prevent re-renders
  const mouse = useRef({ x: -100, y: -100 });
  const cursor = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    // Use GSAP quickSetters to bypass React updates for ultra-fast render speed
    const setCursorX = gsap.quickSetter(el, 'x', 'px');
    const setCursorY = gsap.quickSetter(el, 'y', 'px');

    // Center the element on the cursor tip
    gsap.set(el, { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    // Smooth trailing interpolation inside GSAP ticker (requestAnimationFrame)
    const updateCursor = () => {
      const ease = 0.15; // Smooth trailing factor
      cursor.current.x += (mouse.current.x - cursor.current.x) * ease;
      cursor.current.y += (mouse.current.y - cursor.current.y) * ease;

      setCursorX(cursor.current.x);
      setCursorY(cursor.current.y);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    gsap.ticker.add(updateCursor);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      gsap.ticker.remove(updateCursor);
    };
  }, []);

  const isHovered = type !== 'default';
  const hasText = !!text;

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 pointer-events-none z-[9999] hidden md:flex items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        hasText
          ? 'bg-gold/15 border-gold w-20 h-20'
          : isHovered
          ? 'bg-gold/10 border-gold w-20 h-20'
          : 'bg-transparent border-white/30 w-8 h-8'
      }`}
    >
      {hasText ? (
        <span className="text-[9px] uppercase font-black tracking-[0.25em] text-gold text-center leading-none px-2 select-none">
          {text}
        </span>
      ) : (
        <div
          className={`rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isHovered ? 'w-2.5 h-2.5 bg-gold' : 'w-1.5 h-1.5 bg-white'
          }`}
        />
      )}
    </div>
  );
}

export default memo(CustomCursor);



