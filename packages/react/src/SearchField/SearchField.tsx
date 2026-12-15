import { useId, type InputHTMLAttributes } from 'react';
import { cx } from '../utils/cx';

export type SearchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  label?: string;
};

export function SearchField({
  label = 'Search',
  id,
  className,
  placeholder = 'Search…',
  ...rest
}: SearchFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className={cx('folio-search', className)}>
      <span className="folio-search__icon" aria-hidden="true">
        ⌕
      </span>
      <input
        id={inputId}
        type="search"
        className="folio-search__input"
        aria-label={label}
        placeholder={placeholder}
        {...rest}
      />
    </div>
  );
}
