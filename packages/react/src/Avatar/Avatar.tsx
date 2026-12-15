import type { HTMLAttributes } from 'react';
import { cx } from '../utils/cx';

export type AvatarSize = 'sm' | 'md' | 'lg';

export type AvatarProps = HTMLAttributes<HTMLSpanElement> & {
  name: string;
  src?: string;
  size?: AvatarSize;
};

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ''}${parts[1]![0] ?? ''}`.toUpperCase();
}

export function Avatar({ name, src, size = 'md', className, ...rest }: AvatarProps) {
  return (
    <span
      className={cx('folio-avatar', `folio-avatar--${size}`, className)}
      role="img"
      aria-label={name}
      {...rest}
    >
      {src ? <img className="folio-avatar__img" src={src} alt="" /> : initials(name)}
    </span>
  );
}
