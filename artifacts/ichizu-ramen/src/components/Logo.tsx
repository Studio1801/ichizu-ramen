import { FC } from 'react';
import logoSrc from '@/assets/logo.webp';

export const Logo: FC<{ className?: string; alt?: string }> = ({ className = "w-10 h-10", alt = "Ramen Ichizu & Bar logo" }) => (
  <img
    src={logoSrc}
    alt={alt}
    className={className}
    style={{ objectFit: 'contain' }}
  />
);
