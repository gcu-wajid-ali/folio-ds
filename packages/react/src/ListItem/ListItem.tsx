import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils/cx';

type Shared = {
  title: ReactNode;
  subtitle?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
};

export type ListItemProps =
  | (Shared &
      ButtonHTMLAttributes<HTMLButtonElement> & {
        onPress?: () => void;
        interactive?: true;
      })
  | (Shared &
      HTMLAttributes<HTMLDivElement> & {
        onPress?: undefined;
        interactive?: false;
      });

export function ListItem({
  title,
  subtitle,
  leading,
  trailing,
  interactive,
  onPress,
  className,
  ...rest
}: ListItemProps) {
  const content = (
    <>
      {leading}
      <div className="folio-list-item__content">
        <p className="folio-list-item__title">{title}</p>
        {subtitle ? <p className="folio-list-item__subtitle">{subtitle}</p> : null}
      </div>
      {trailing}
    </>
  );

  if (interactive || onPress) {
    return (
      <button
        type="button"
        className={cx('folio-list-item', 'folio-list-item--interactive', className)}
        onClick={onPress}
        {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={cx('folio-list-item', className)} {...(rest as HTMLAttributes<HTMLDivElement>)}>
      {content}
    </div>
  );
}
