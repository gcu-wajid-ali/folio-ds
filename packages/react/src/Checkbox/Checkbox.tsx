import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  label: ReactNode;
};

export function Checkbox({ label, id, className, disabled, ...rest }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <label className={cx('folio-check', className)} htmlFor={inputId}>
      <input
        id={inputId}
        type="checkbox"
        className="folio-check__input"
        disabled={disabled}
        {...rest}
      />
      <span className="folio-check__box" aria-hidden="true" />
      <span className="folio-check__label">{label}</span>
    </label>
  );
}
