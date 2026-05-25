import { useEffect, useRef, memo } from 'react';

/**
 * High-performance, canvas-based floating particles backdrop.
 * Simulates luxury marble crystalline dust floating silently in space.
 * Fully decoupled from React state to run at 60fps/120fps.
 */
function FloatingParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    const maxParticles = 35;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        speedX: Math.random() * 0.15 - 0.075,
        speedY: Math.random() * 0.2 - 0.03, // slow upward drift
        opacity: Math.random() * 0.5 + 0.1,
        fadeSpeed: Math.random() * 0.002 + 0.0005,
        fadeDirection: Math.random() > 0.5 ? 1 : -1,
        // Gold hues or soft whites
        color: Math.random() > 0.6 ? '212, 175, 55' : '255, 255, 255',
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        // Move particle
        p.x += p.speedX;
        p.y -= p.speedY;

        // Opacity oscillation (shimmer)
        p.opacity += p.fadeSpeed * p.fadeDirection;
        if (p.opacity >= 0.6) {
          p.fadeDirection = -1;
        } else if (p.opacity <= 0.05) {
          p.fadeDirection = 1;
        }

        // Boundary wrap
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) {
          p.y = canvas.height;
          p.opacity = 0.05;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[1] opacity-70 bg-transparent"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

export default memo(FloatingParticles);

