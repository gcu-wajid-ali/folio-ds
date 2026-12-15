import type { HTMLAttributes } from 'react';
import { cx } from '../utils/cx';

export type DividerOrientation = 'horizontal' | 'vertical';

export type DividerProps = HTMLAttributes<HTMLHRElement> & {
  orientation?: DividerOrientation;
};

export function Divider({ orientation = 'horizontal', className, ...rest }: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <hr
        className={cx('folio-divider', 'folio-divider--vertical', className)}
        aria-orientation="vertical"
        {...rest}
      />
    );
  }

  return <hr className={cx('folio-divider', className)} {...rest} />;
}
