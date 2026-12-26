import { useEffect, useRef } from 'react';

export function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${pointerX - 190}px, ${pointerY - 190}px, 0)`;
        glow.classList.add('is-active');
        frame = 0;
      });
    };

    const hideGlow = () => glow.classList.remove('is-active');

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', hideGlow);
    document.addEventListener('pointerleave', hideGlow);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', hideGlow);
      document.removeEventListener('pointerleave', hideGlow);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="cursor-glow" ref={glowRef} aria-hidden="true" />;
}
