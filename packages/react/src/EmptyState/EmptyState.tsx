import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils/cx';

export type EmptyStateProps = HTMLAttributes<HTMLDivElement> & {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
};

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
  ...rest
}: EmptyStateProps) {
  return (
    <div className={cx('folio-empty', className)} {...rest}>
      {icon ? <div className="folio-empty__icon">{icon}</div> : null}
      <p className="folio-empty__title">{title}</p>
      {description ? <p className="folio-empty__description">{description}</p> : null}
      {action ? <div className="folio-empty__action">{action}</div> : null}
    </div>
  );
}
