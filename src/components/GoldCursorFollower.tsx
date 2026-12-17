import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function GoldCursorFollower() {
  const reducedMotion = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -100,
    y: -100,
    visible: false,
  });

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setPos((prev) => ({ ...prev, visible: false }));

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion || !pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="hidden lg:block fixed top-0 left-0 w-7 h-7 rounded-full border border-[#C8A464]/55 pointer-events-none z-[65] transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x - 14}px, ${pos.y - 14}px, 0)`,
      }}
    />
  );
}
