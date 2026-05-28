import { useEffect, useRef, memo } from 'react';
import gsap from 'gsap';
import { useCursor } from '@/hooks';

/**
 * Bespoke luxury mouse pointer utilizing the Icons8 Soft Teal Gradient cursor.
 * Features an instant, zero-latency cursor tip image for maximum responsiveness,
 * coupled with a smooth, GPU-accelerated trailing teal glow ring.
 */
function CustomCursor() {
  const { type, text } = useCursor();
  const ringRef = useRef(null);
  const tipRef = useRef(null);
  
  // Track mouse coordinates outside of React state
  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const ringEl = ringRef.current;
    const tipEl = tipRef.current;
    if (!ringEl || !tipEl) return;

    // Use GSAP quickSetters for ultra-fast, direct style updates bypassing React
    const setRingX = gsap.quickSetter(ringEl, 'x', 'px');
    const setRingY = gsap.quickSetter(ringEl, 'y', 'px');
    const setTipX = gsap.quickSetter(tipEl, 'x', 'px');
    const setTipY = gsap.quickSetter(tipEl, 'y', 'px');

    // Initial position
    gsap.set(ringEl, { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    gsap.set(tipEl, { x: -100, y: -100 });

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      
      // Update the cursor tip instantly for zero-latency, high-performance feeling
      setTipX(e.clientX);
      setTipY(e.clientY);
    };

    // Smooth trailing interpolation inside GSAP ticker for the outer ring
    const updateRing = () => {
      const ease = 0.18; // Smooth lag factor
      ring.current.x += (mouse.current.x - ring.current.x) * ease;
      ring.current.y += (mouse.current.y - ring.current.y) * ease;

      setRingX(ring.current.x);
      setRingY(ring.current.y);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    gsap.ticker.add(updateRing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      gsap.ticker.remove(updateRing);
    };
  }, []);

  const isHovered = type !== 'default';
  const hasText = !!text;

  return (
    <>
      {/* Trailing Luxury Ring (Smooth Lerp) */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] hidden md:flex items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hasText
            ? 'bg-teal-500/15 border-teal-400 w-24 h-24'
            : isHovered
            ? 'bg-teal-500/10 border-teal-400 w-20 h-20'
            : 'bg-transparent border-teal-500/30 w-10 h-10'
        }`}
      >
        {hasText && (
          <span className="text-[9px] uppercase font-black tracking-[0.25em] text-teal-300 text-center leading-none px-2 select-none">
            {text}
          </span>
        )}
      </div>

      {/* Cursor Tip (Instant Zero-Latency) */}
      <div
        ref={tipRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000] hidden md:block"
        style={{
          // Slightly offset to align the cursor hot-spot tip with the exact click coordinates
          marginLeft: '-1px',
          marginTop: '-1px'
        }}
      >
        <img
          src="https://img.icons8.com/?size=32&id=KVbg7NZVjavr&format=png"
          alt="Cursor"
          className="w-4 h-4 select-none object-contain"
          draggable="false"
        />
      </div>
    </>
  );
}

export default memo(CustomCursor);




