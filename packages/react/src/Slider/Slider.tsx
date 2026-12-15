import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  label: ReactNode;
  showValue?: boolean;
};

export function Slider({
  label,
  showValue = true,
  id,
  className,
  min = 0,
  max = 100,
  value,
  defaultValue,
  ...rest
}: SliderProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const display = value ?? defaultValue ?? min;

  return (
    <div className={cx('folio-slider', className)}>
      <div className="folio-slider__label-row">
        <label htmlFor={inputId}>{label}</label>
        {showValue ? <span>{display}</span> : null}
      </div>
      <input
        id={inputId}
        type="range"
        className="folio-slider__input"
        min={min}
        max={max}
        value={value}
        defaultValue={defaultValue}
        {...rest}
      />
    </div>
  );
}
