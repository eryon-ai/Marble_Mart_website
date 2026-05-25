import { m, useScroll, useSpring } from 'framer-motion';

/**
 * Top horizontal scroll depth progress indicator.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <m.div
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gold origin-left z-[99] pointer-events-none"
      style={{ scaleX }}
    />
  );
}

