import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils/cx';

export type IconButtonSize = 'sm' | 'md' | 'lg';
export type IconButtonVariant = 'ghost' | 'subtle';

export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  children: ReactNode;
  size?: IconButtonSize;
  variant?: IconButtonVariant;
};

export function IconButton({
  label,
  children,
  size = 'md',
  variant = 'ghost',
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx(
        'folio-icon-btn',
        `folio-icon-btn--${size}`,
        `folio-icon-btn--${variant}`,
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
