import { useId, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { cx } from '../utils/cx';

export type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
};

export function TextArea({
  label,
  hint,
  error,
  id,
  className,
  disabled,
  rows = 4,
  ...rest
}: TextAreaProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cx('folio-field', className)}>
      <label className="folio-field__label" htmlFor={fieldId}>
        {label}
      </label>
      <textarea
        id={fieldId}
        className="folio-textarea"
        disabled={disabled}
        rows={rows}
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
