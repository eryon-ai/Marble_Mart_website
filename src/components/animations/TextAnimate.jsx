import { memo } from 'react';
import { m } from 'framer-motion';

/**
 * Animated typography component that splits text into words
 * and slides them up for a premium editorial showcase look.
 */
function TextAnimate({ text, className = '', delay = 0, as: Component = 'h2' }) {
  const words = text.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: delay,
      },
    },
  };

  const childVariants = {
    hidden: {
      y: '120%',
      transition: { ease: [0.16, 1, 0.3, 1], duration: 0.8 },
    },
    visible: {
      y: '0%',
      transition: { ease: [0.16, 1, 0.3, 1], duration: 0.8 },
    },
  };

  return (
    <Component className={`inline-block ${className}`}>
      <m.span
        className="flex flex-wrap overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        {words.map((word, index) => (
          <span key={index} className="relative inline-block overflow-hidden mr-[0.25em] py-[0.1em] -my-[0.1em]">
            <m.span variants={childVariants} className="inline-block">
              {word}
            </m.span>
          </span>
        ))}
      </m.span>
    </Component>
  );
}

export default memo(TextAnimate);

