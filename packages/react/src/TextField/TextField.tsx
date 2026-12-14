import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
};

export function TextField({
  label,
  hint,
  error,
  id,
  className,
  disabled,
  ...rest
}: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cx('folio-field', className)}>
      <label className="folio-field__label" htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        className="folio-field__input"
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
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
