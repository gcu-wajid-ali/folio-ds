import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils/cx';

export type CardProps = HTMLAttributes<HTMLElement> & {
  title?: ReactNode;
  children: ReactNode;
};

export function Card({ title, className, children, ...rest }: CardProps) {
  return (
    <article className={cx('folio-card', className)} {...rest}>
      {title ? <h3 className="folio-card__title">{title}</h3> : null}
      <div className="folio-card__body">{children}</div>
    </article>
  );
}
