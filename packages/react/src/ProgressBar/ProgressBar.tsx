import type { HTMLAttributes } from 'react';
import { cx } from '../utils/cx';

export type ProgressBarProps = HTMLAttributes<HTMLDivElement> & {
  value: number;
  max?: number;
  label?: string;
};

export function ProgressBar({
  value,
  max = 100,
  label = 'Progress',
  className,
  ...rest
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(value, max));
  const percent = max === 0 ? 0 : (clamped / max) * 100;

  return (
    <div
      className={cx('folio-progress', className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
      {...rest}
    >
      <div className="folio-progress__bar" style={{ width: `${percent}%` }} />
    </div>
  );
}
