import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils/cx';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

export type AlertProps = HTMLAttributes<HTMLDivElement> & {
  tone?: AlertTone;
  title?: ReactNode;
  children: ReactNode;
};

export function Alert({ tone = 'info', title, className, children, ...rest }: AlertProps) {
  return (
    <div
      className={cx('folio-alert', `folio-alert--${tone}`, className)}
      role="status"
      {...rest}
    >
      <div>
        {title ? <p className="folio-alert__title">{title}</p> : null}
        <div className="folio-alert__body">{children}</div>
      </div>
    </div>
  );
}
