import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Image container that triggers a cinematic sliding reveal mask on scroll.
 */
export default function ImageRevealMask({
  src,
  alt = 'Marble Mart Showcase',
  className = '',
  containerClassName = 'h-[400px]',
  direction = 'left', // 'left', 'right', 'up'
}) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const img = imgRef.current;
    if (!container || !img) return;

    let startClip;
    let endClip = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

    switch (direction) {
      case 'right':
        startClip = 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)';
        break;
      case 'up':
        startClip = 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)';
        break;
      case 'left':
      default:
        startClip = 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)';
        break;
    }

    // Set initial clip mask
    gsap.set(container, { clipPath: startClip });
    gsap.set(img, { scale: 1.15 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 85%',
        end: 'bottom 40%',
        toggleActions: 'play none none none',
        once: true,
      },
    });

    tl.to(container, {
      clipPath: endClip,
      duration: 1.4,
      ease: 'power3.inOut',
    }).to(
      img,
      {
        scale: 1,
        duration: 1.6,
        ease: 'power2.out',
      },
      '-=1.2'
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === container) {
          trigger.kill();
        }
      });
    };
  }, [direction]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden ${containerClassName}`}
      style={{ WebkitClipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }} // Safari compatibility
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
}
