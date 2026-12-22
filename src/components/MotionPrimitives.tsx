import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;
export const EASE_SWIFT = [0.22, 1, 0.36, 1] as const;

interface MaskedLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export const MaskedLine: React.FC<MaskedLineProps> = ({
  children,
  delay = 0,
  className = '',
  immediate = false,
}) => {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '108%', opacity: 0.001 }}
        animate={immediate ? { y: '0%', opacity: 1 } : undefined}
        whileInView={!immediate ? { y: '0%', opacity: 1 } : undefined}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.85,
          delay,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
};

interface RevealMaskProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'vertical';
  immediate?: boolean;
}

export const RevealMask: React.FC<RevealMaskProps> = ({
  children,
  delay = 0,
  className = '',
  direction = 'up',
  immediate = false,
}) => {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const initialClip =
    direction === 'vertical'
      ? 'inset(100% 0% 0% 0%)'
      : 'inset(14% 0% 0% 0%)';

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: initialClip, opacity: 0.01 }}
      animate={immediate ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 } : undefined}
      whileInView={!immediate ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 } : undefined}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.95,
        delay,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  );
};

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  y = 22,
  className = '',
}) => {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.75,
        delay,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.22,
  onClick,
  type = 'button',
  ariaLabel,
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={reduced ? undefined : { x: springX, y: springY }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  className = '',
  offset = 28,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={reduced ? undefined : { y, scale: 1.08 }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};
