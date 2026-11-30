import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Bulletproof viewport visibility hook combining IntersectionObserver (with generous
 * rootMargin) and a passive scroll bounding-rect fallback so revealed headings and
 * cards can never stay stuck invisible on programmatic scrolls or tall sections.
 */
function useRevealInView(
  ref: React.RefObject<HTMLElement | null>,
  immediate: boolean
): boolean {
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || visible) return;
    const el = ref.current;
    if (!el) return;

    const checkRect = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.top < vh + 100 && rect.bottom > -100) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkRect()) return;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setVisible(true);
            observer?.disconnect();
          }
        },
        { threshold: 0.01, rootMargin: '100px 0px 100px 0px' }
      );
      observer.observe(el);
    }

    const onScrollOrResize = () => {
      if (checkRect()) {
        observer?.disconnect();
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [immediate, visible, ref]);

  return visible;
}

interface KineticHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  className?: string;
  accentPhrase?: string;
  accentClassName?: string;
  delay?: number;
  immediate?: boolean;
}

export const KineticHeading: React.FC<KineticHeadingProps> = ({
  text,
  as = 'h2',
  className = '',
  accentPhrase,
  accentClassName = 'aura-text-shimmer',
  delay = 0,
  immediate = false,
}) => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldReveal = useRevealInView(headingRef, immediate);

  const words = text.split(' ');
  const accentWords = accentPhrase ? accentPhrase.split(' ') : [];

  let accentStart = -1;
  if (accentWords.length > 0) {
    for (let i = 0; i <= words.length - accentWords.length; i++) {
      const slice = words.slice(i, i + accentWords.length).join(' ');
      if (slice === accentPhrase) {
        accentStart = i;
        break;
      }
    }
  }

  const Tag = as;

  return (
    <Tag ref={headingRef} className={className}>
      {words.map((word, idx) => {
        const isAccent =
          accentStart !== -1 &&
          idx >= accentStart &&
          idx < accentStart + accentWords.length;

        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
          >
            <motion.span
              className={`inline-block will-change-transform ${isAccent ? accentClassName : ''}`}
              initial={{ y: '108%', opacity: 0 }}
              animate={shouldReveal ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
              transition={{
                duration: 0.65,
                delay: delay + idx * 0.04,
                ease: LUXURY_EASE,
              }}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </Tag>
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 20,
  immediate = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReveal = useRevealInView(containerRef, immediate);

  return (
    <motion.div
      ref={containerRef}
      className={className}
      initial={{ opacity: 0, y }}
      animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration: 0.6,
        delay,
        ease: LUXURY_EASE,
      }}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  immediate?: boolean;
}

export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  className = '',
  stagger = 0.065,
  delay = 0.03,
  immediate = false,
}) => {
  const groupRef = useRef<HTMLDivElement>(null);
  const shouldReveal = useRevealInView(groupRef, immediate);

  return (
    <motion.div
      ref={groupRef}
      className={className}
      initial="hidden"
      animate={shouldReveal ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
}) => {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.48,
            ease: LUXURY_EASE,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 480,
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    const startValue = prevValueRef.current;
    const diff = value - startValue;
    if (diff === 0) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + diff * eased;
      setDisplayValue(current);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
        prevValueRef.current = value;
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      prevValueRef.current = value;
    };
  }, [value, duration]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString();

  return (
    <span className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  type = 'button',
  strength = 0.16,
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={btnRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      whileTap={{ scale: 0.975 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20, mass: 0.5 }}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
    </motion.button>
  );
};

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-sky-300 via-sky-500 to-cyan-400 pointer-events-none"
    />
  );
};
