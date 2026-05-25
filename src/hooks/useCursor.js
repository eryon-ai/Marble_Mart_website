import { useEffect, useState } from 'react';

/**
 * Custom hook to track active cursor hover state types and text tags.
 */
export default function useCursor() {
  const [cursorState, setCursorState] = useState({
    type: 'default', // 'default', 'hover', 'pointer', 'text'
    text: '',
  });

  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target.closest('[data-cursor]');
      
      if (target) {
        const type = target.getAttribute('data-cursor') || 'hover';
        const text = target.getAttribute('data-cursor-text') || '';
        setCursorState({ type, text });
      } else {
        // If it's a standard link or button without explicit data-cursor
        const isInteractive = e.target.closest('a, button, [role="button"], input, select, textarea');
        if (isInteractive) {
          setCursorState({ type: 'hover', text: '' });
        } else {
          setCursorState({ type: 'default', text: '' });
        }
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return cursorState;
}
