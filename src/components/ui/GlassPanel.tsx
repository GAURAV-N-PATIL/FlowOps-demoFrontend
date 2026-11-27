import type { ElementType, HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

interface GlassPanelProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
}

/** Shared translucent surface: fill, gradient hairline border, blur and shadow come from tokens. */
export function GlassPanel({ as: Component = 'div', className, ...rest }: GlassPanelProps) {
  return <Component className={cn('glass', className)} {...rest} />;
}
