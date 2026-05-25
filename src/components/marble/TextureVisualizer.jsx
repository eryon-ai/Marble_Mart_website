import { useState, useRef } from 'react';
import { optimizeImage } from '@/services';

/**
 * Premium Marble Texture Visualizer.
 * Features mouse-tracking flashlight sweep, lens zoom, and texture finish modifiers.
 */
export default function TextureVisualizer({ image }) {
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const [finish, setFinish] = useState('polished'); // 'polished', 'honed', 'leathered'
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y });
  };

  // Adjust style filters based on finish choice
  const getFilterStyle = () => {
    switch (finish) {
      case 'honed':
        return 'contrast-[0.88] brightness-[0.92] saturate-[0.85]'; // Matte, low reflection
      case 'leathered':
        return 'contrast-[1.15] brightness-[0.8] saturate-[0.9] hue-rotate-[1deg]'; // Deep relief shadows
      case 'polished':
      default:
        return 'contrast-[1.05] brightness-[1.02] saturate-[1.0]'; // Shiny polished veins
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 select-none">
      
      {/* Visualizer Frame */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="relative overflow-hidden w-full h-[380px] md:h-[480px] rounded-[2.5rem] border border-white/5 bg-onyx cursor-none group"
      >
        {/* Base Texture Image */}
        <img
          src={optimizeImage(image, { width: 1200 })}
          alt="Luxury Marble Surface Texture"
          className={`w-full h-full object-cover transition-all duration-500 ${getFilterStyle()}`}
        />

        {/* Dynamic Light Sweep Highlight Overlay */}
        {isHovering && (
          <div
            className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-75"
            style={{
              background: `radial-gradient(circle 180px at ${coords.x}% ${coords.y}%, rgba(255, 255, 255, 0.45) 0%, transparent 100%)`,
            }}
          />
        )}

        {/* High Magnification Detail Lens */}
        {isHovering && (
          <div
            className="absolute bottom-6 right-6 w-32 h-32 rounded-full border-2 border-gold shadow-2xl overflow-hidden pointer-events-none z-20 bg-onyx transition-transform duration-200"
            style={{
              backgroundImage: `url(${optimizeImage(image, { width: 1600 })})`,
              backgroundPosition: `${coords.x}% ${coords.y}%`,
              backgroundSize: '250% 250%',
            }}
          />
        )}

        {/* Overlay instructions */}
        <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-md border border-white/5 px-4 py-2 rounded-full text-[9px] uppercase tracking-widest text-zinc-400">
          Move cursor to examine texture details
        </div>
      </div>

      {/* Switch Toggles */}
      <div className="flex gap-3 bg-white/[0.03] border border-white/5 p-1.5 rounded-full self-center">
        {['polished', 'honed', 'leathered'].map((item) => (
          <button
            key={item}
            onClick={() => setFinish(item)}
            className={`px-5 py-2.5 rounded-full text-[9px] uppercase tracking-[0.2em] font-bold transition-all duration-300 ${
              finish === item
                ? 'bg-gold text-black'
                : 'text-zinc-500 hover:text-white hover:bg-white/5'
            }`}
            data-cursor="hover"
          >
            {item}
          </button>
        ))}
      </div>

    </div>
  );
}
