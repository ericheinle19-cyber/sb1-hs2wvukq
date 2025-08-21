import React, { useEffect, useState } from 'react';

export default function CursorLight() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-96 h-96 pointer-events-none z-30 transition-all duration-300 ease-out"
      style={{
        transform: `translate(${mousePosition.x - 192}px, ${mousePosition.y - 192}px)`,
        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, rgba(59, 130, 246, 0.1) 30%, rgba(147, 51, 234, 0.05) 60%, transparent 100%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
      }}
    />
  );
}