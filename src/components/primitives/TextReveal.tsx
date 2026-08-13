import React, { useEffect, useRef, useState } from 'react';

interface TextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  delayMs?: number;
  staggerMs?: number;
  serif?: boolean;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  as: Component = 'h1',
  className = '',
  delayMs = 0,
  staggerMs = 50,
  serif = false,
}) => {
  const [inView, setInView] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setInView(true);
            }, delayMs);
            if (domRef.current) observer.unobserve(domRef.current);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const current = domRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [delayMs]);

  const words = text.split(' ');

  return (
    <div ref={domRef} className="inline-block">
      <Component className={`${serif ? 'font-serif' : ''} ${className}`}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block transition-all ease-[cubic-bezier(0.16,1,0.3,1)] mr-[0.25em]"
            style={{
              transitionDuration: '600ms',
              transitionDelay: `${idx * staggerMs}ms`,
              opacity: inView ? 1 : 0,
              filter: inView ? 'blur(0px)' : 'blur(12px)',
              transform: inView ? 'translateY(0px)' : 'translateY(10px)',
              willChange: 'filter, opacity, transform',
            }}
          >
            {word}
          </span>
        ))}
      </Component>
    </div>
  );
};
