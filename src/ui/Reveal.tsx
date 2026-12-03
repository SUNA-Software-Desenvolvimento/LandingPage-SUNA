import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { observeReveal } from '../lib/motion';

/** Entrada suave ao rolar (opacidade + deslocamento). Respeita prefers-reduced-motion. */
export function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  children,
  ...rest
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
  [key: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => observeReveal(ref.current), []);
  return (
    <Tag ref={ref} data-reveal="" className={className} style={{ '--reveal-delay': `${delay}ms` } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}
