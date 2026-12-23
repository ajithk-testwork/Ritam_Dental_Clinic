import React, { useEffect, useRef } from 'react';
import { attachMagnetic } from '../utils/gsapMotion';

interface MagneticCtaProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  strength?: number;
  ariaLabel?: string;
  cursorLabel?: string;
}

export const MagneticCta: React.FC<MagneticCtaProps> = ({
  children,
  onClick,
  className = '',
  type = 'button',
  strength = 0.24,
  ariaLabel,
  cursorLabel,
}) => {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return attachMagnetic(ref.current, strength);
  }, [strength]);

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
      className={`will-change-transform ${className}`}
    >
      {children}
    </button>
  );
};
