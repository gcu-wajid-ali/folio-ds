import { useId, type ReactNode, type SelectHTMLAttributes } from 'react';
import { cx } from '../utils/cx';

export type SelectOption = {
  value: string;
  label: ReactNode;
};

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> & {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  options: SelectOption[];
};

export function Select({
  label,
  hint,
  error,
  options,
  id,
  className,
  disabled,
  ...rest
}: SelectProps) {
  const autoId = useId();
  const selectId = id ?? autoId;
  const hintId = hint ? `${selectId}-hint` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cx('folio-field', className)}>
      <label className="folio-field__label" htmlFor={selectId}>
        {label}
      </label>
      <select
        id={selectId}
        className="folio-field__select"
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <span id={errorId} className="folio-field__error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span id={hintId} className="folio-field__hint">
          {hint}
        </span>
      ) : null}
    </div>
  );
}