import type { HTMLAttributes } from 'react';
import { cx } from '../utils/cx';

export type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  width?: number | string;
  height?: number | string;
  circle?: boolean;
};

export function Skeleton({
  width = '100%',
  height = 16,
  circle = false,
  className,
  style,
  ...rest
}: SkeletonProps) {
  return (
    <div
      className={cx('folio-skeleton', circle && 'folio-skeleton--circle', className)}
      aria-hidden="true"
      style={{
        width,
        height: circle && typeof width === 'number' ? width : height,
        ...style,
      }}
      {...rest}
    />
  );
}
