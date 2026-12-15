import type { HTMLAttributes } from 'react';
import { cx } from '../utils/cx';

export type TabItem = {
  id: string;
  label: string;
  disabled?: boolean;
};

export type TabsProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  items: TabItem[];
  value: string;
  onValueChange: (id: string) => void;
};

export function Tabs({ items, value, onValueChange, className, ...rest }: TabsProps) {
  return (
    <div className={cx('folio-tabs', className)} role="tablist" {...rest}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          className="folio-tab"
          id={`folio-tab-${item.id}`}
          aria-selected={value === item.id}
          disabled={item.disabled}
          onClick={() => onValueChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
