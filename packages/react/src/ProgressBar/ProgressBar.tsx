import type { CSSProperties, HTMLAttributes } from 'react';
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
  style,
  ...rest
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(Math.max(Number(value) || 0, 0), safeMax);
  const percent = (clamped / safeMax) * 100;

  return (
    <div
      className={cx('folio-progress', className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      style={style}
      {...rest}
    >
      <div
        className="folio-progress__bar"
        style={{ width: `${percent}%` } satisfies CSSProperties}
      />
    </div>
  );
}
