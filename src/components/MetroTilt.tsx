import React, { useCallback, useRef } from 'react';

interface MetroTiltProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  maxHoverTilt?: number;
  maxPressTilt?: number;
  children: React.ReactNode;
}

/**
 * Authentic Windows Phone Silverlight Toolkit TiltEffect (PlaneProjection).
 * Tilts dynamically in 3D space toward the pointer / press coordinate
 * and springs back smoothly with Metro exponential deceleration.
 */
export const MetroTiltButton: React.FC<MetroTiltProps> = ({
  maxHoverTilt = 6,
  maxPressTilt = 14,
  className = '',
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  children,
  ...rest
}) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const pressedRef = useRef(false);

  const applyTilt = useCallback(
    (clientX: number, clientY: number, isPressed: boolean) => {
      const el = btnRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
      const deg = isPressed ? maxPressTilt : maxHoverTilt;
      const rotateY = nx * deg;
      const rotateX = -ny * deg;
      const tz = isPressed ? -14 : 0;
      const scale = isPressed ? 0.965 : 1;

      el.style.setProperty('--tilt-rx', `${rotateX.toFixed(2)}deg`);
      el.style.setProperty('--tilt-ry', `${rotateY.toFixed(2)}deg`);
      el.style.setProperty('--tilt-tz', `${tz}px`);
      el.style.setProperty('--tilt-scale', `${scale}`);
    },
    [maxHoverTilt, maxPressTilt]
  );

  const resetTilt = useCallback(() => {
    const el = btnRef.current;
    if (!el) return;
    pressedRef.current = false;
    el.classList.remove('is-tilting-press');
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--tilt-tz', '0px');
    el.style.setProperty('--tilt-scale', '1');
  }, []);

  return (
    <button
      ref={btnRef}
      className={`metro-tilt-surface ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== 'touch') {
          applyTilt(e.clientX, e.clientY, pressedRef.current);
        }
        onPointerMove?.(e);
      }}
      onPointerDown={(e) => {
        pressedRef.current = true;
        btnRef.current?.classList.add('is-tilting-press');
        applyTilt(e.clientX, e.clientY, true);
        onPointerDown?.(e);
      }}
      onPointerUp={(e) => {
        pressedRef.current = false;
        btnRef.current?.classList.remove('is-tilting-press');
        if (e.pointerType !== 'touch') {
          applyTilt(e.clientX, e.clientY, false);
        } else {
          resetTilt();
        }
        onPointerUp?.(e);
      }}
      onPointerLeave={(e) => {
        resetTilt();
        onPointerLeave?.(e);
      }}
      onPointerCancel={(e) => {
        resetTilt();
        onPointerCancel?.(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
};
