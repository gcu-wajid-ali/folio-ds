import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils/cx';

export type ChipProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  selected?: boolean;
  onRemove?: () => void;
};

export function Chip({
  children,
  selected = false,
  onRemove,
  className,
  ...rest
}: ChipProps) {
  return (
    <span
      className={cx('folio-chip', selected && 'folio-chip--selected', className)}
      {...rest}
    >
      {children}
      {onRemove ? (
        <button
          type="button"
          className="folio-chip__remove"
          aria-label="Remove"
          onClick={onRemove}
        >
          ×
        </button>
      ) : null}
    </span>
  );
}
