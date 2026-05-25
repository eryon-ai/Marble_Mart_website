import { useParallax } from '@/hooks';
import { optimizeImage } from '@/services';

/**
 * Image component that slides in parallax relative to its viewport scroll position.
 */
export default function ParallaxImage({
  src,
  alt = 'Marble Mart Showcase',
  speed = 0.1,
  className = '',
  containerClassName = 'h-[400px]',
}) {
  const imgRef = useParallax(speed);

  return (
    <div className={`relative w-full overflow-hidden ${containerClassName}`}>
      <img
        ref={imgRef}
        src={optimizeImage(src, { width: 1200 })}
        alt={alt}
        className={`absolute inset-0 w-full h-[130%] object-cover -top-[15%] scale-110 ${className}`}
      />
    </div>
  );
}
