import {
  cloneElement,
  useId,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cx } from '../utils/cx';

export type TooltipProps = {
  content: ReactNode;
  children: ReactElement;
  className?: string;
};

export function Tooltip({ content, children, className }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const tooltipId = useId();

  const child = cloneElement(children, {
    ...(visible ? { 'aria-describedby': tooltipId } : {}),
  });

  return (
    <span
      className={cx('folio-tooltip', className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {child}
      {visible ? (
        <span id={tooltipId} role="tooltip" className="folio-tooltip__bubble">
          {content}
        </span>
      ) : null}
    </span>
  );
}