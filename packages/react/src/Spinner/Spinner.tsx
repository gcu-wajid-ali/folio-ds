import type { HTMLAttributes } from 'react';
import { cx } from '../utils/cx';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export type SpinnerProps = HTMLAttributes<HTMLSpanElement> & {
  size?: SpinnerSize;
  label?: string;
};

export function Spinner({ size = 'md', label = 'Loading', className, ...rest }: SpinnerProps) {
  return (
    <span
      className={cx('folio-spinner', `folio-spinner--${size}`, className)}
      role="status"
      aria-label={label}
      {...rest}
    />
  );
}
