'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const useMouse = () => {
  const [mouseState, setMouseState] = useState<{ x: number | null; y: number | null }>({ x: null, y: null });

  const handleMouseMove = useCallback((event: MouseEvent) => {
    setMouseState({
      x: event.clientX,
      y: event.clientY,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMouseState({ x: null, y: null });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return mouseState;
};

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  intensity: number;
}

export const CursorGradient = () => {
  const mouseState = useMouse();
  const [hue, setHue] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (mouseState.x !== null && mouseState.y !== null) {
      // Update hue based on X position
      setHue(mouseState.x % 360);

      // Generate fewer particles per frame to avoid depth errors
      const newParticles: Particle[] = Array.from({ length: 2 }, () => ({
        id: Math.random() + Date.now(),
        x: mouseState.x! + (Math.random() - 0.5) * 15,
        y: mouseState.y! + (Math.random() - 0.5) * 15,
        size: Math.random() * 2 + 2,
        intensity: Math.random() * 0.4 + 0.6,
      }));

      setParticles((prev) => [...prev, ...newParticles].slice(-25));
    }
  }, [mouseState.x, mouseState.y]);

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Hide the real cursor globally if this component is active */}
      <style jsx global>{`
        body {
          cursor: none !important;
        }
        a, button, [role="button"] {
          cursor: none !important;
        }
      `}</style>

      {mouseState.x !== null && mouseState.y !== null && (
        <>
          {/* Main Glowing Cursor */}
          <motion.div
            className="fixed pointer-events-none"
            style={{
              left: mouseState.x,
              top: mouseState.y,
              x: '-50%',
              y: '-50%',
              width: '32px',
              height: '32px',
            }}
            transition={{ type: "spring", damping: 25, stiffness: 300, mass: 0.5 }}
          >
            <div
              className="w-full h-full rounded-full mix-blend-screen"
              style={{
                background: `radial-gradient(
                  circle at center,
                  hsl(${hue}, 100%, 75%),
                  hsl(${(hue + 60) % 360}, 100%, 65%)
                )`,
                boxShadow: `0 0 25px hsl(${hue}, 100%, 50%, 0.6)`,
              }}
            />
          </motion.div>

          {/* Particle Trail */}
          <AnimatePresence>
            {particles.map((particle, index) => (
              <motion.div
                key={particle.id}
                className="fixed pointer-events-none mix-blend-screen"
                style={{
                  left: particle.x,
                  top: particle.y,
                  x: '-50%',
                  y: '-50%',
                }}
                initial={{ opacity: particle.intensity, scale: 0 }}
                animate={{ opacity: 0, scale: particle.size }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <div
                  className="rounded-full"
                  style={{
                    width: `${particle.size * 4}px`,
                    height: `${particle.size * 4}px`,
                    background: `radial-gradient(
                      circle at center,
                      hsl(${(hue + index * 8) % 360}, 100%, ${75 + particle.intensity * 20}%),
                      transparent
                    )`,
                    filter: 'blur(1px)',
                    boxShadow: `0 0 ${particle.size * 2}px hsl(${(hue + index * 8) % 360}, 100%, 50%, ${particle.intensity * 0.5})`,
                  }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </>
      )}
    </div>
  );
};
