import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  label: ReactNode;
};

export function Switch({ label, id, className, disabled, ...rest }: SwitchProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <label className={cx('folio-switch', className)} htmlFor={inputId}>
      <input
        id={inputId}
        type="checkbox"
        role="switch"
        className="folio-switch__input"
        disabled={disabled}
        {...rest}
      />
      <span className="folio-switch__track" aria-hidden="true">
        <span className="folio-switch__thumb" />
      </span>
      <span className="folio-switch__label">{label}</span>
    </label>
  );
}
