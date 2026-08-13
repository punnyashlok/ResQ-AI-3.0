import React, { useEffect, useRef, useState } from 'react';

interface BlurRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
  durationMs?: number;
  yOffset?: number;
  once?: boolean;
}

export const BlurReveal: React.FC<BlurRevealProps> = ({
  children,
  delayMs = 0,
  className = '',
  durationMs = 700,
  yOffset = 16,
  once = true,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsVisible(true);
            }, delayMs);
            if (once && domRef.current) {
              observer.unobserve(domRef.current);
            }
          } else if (!once) {
            setIsVisible(false);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const current = domRef.current;
    if (current) {
      observer.observe(current);
    }

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [delayMs, once]);

  return (
    <div
      ref={domRef}
      className={`transition-all ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
      style={{
        transitionDuration: `${durationMs}ms`,
        opacity: isVisible ? 1 : 0,
        filter: isVisible ? 'blur(0px)' : 'blur(16px)',
        transform: isVisible ? 'translateY(0px)' : `translateY(${yOffset}px)`,
        willChange: 'filter, opacity, transform',
      }}
    >
      {children}
    </div>
  );
};
