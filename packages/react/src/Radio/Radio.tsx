import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  label: ReactNode;
};

export function Radio({ label, id, className, disabled, ...rest }: RadioProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <label className={cx('folio-radio', className)} htmlFor={inputId}>
      <input id={inputId} type="radio" className="folio-radio__input" disabled={disabled} {...rest} />
      <span className="folio-radio__dot" aria-hidden="true" />
      <span className="folio-radio__label">{label}</span>
    </label>
  );
}
