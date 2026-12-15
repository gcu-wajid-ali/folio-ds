import { useEffect, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Button } from '../Button/Button';

export type ModalProps = {
  open: boolean;
  title: ReactNode;
  children: ReactNode;
  onClose: () => void;
  primaryAction?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
  className?: string;
};

export function Modal({
  open,
  title,
  children,
  onClose,
  primaryAction,
  secondaryAction,
  className,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="folio-modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className={cx('folio-modal', className)}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : 'Dialog'}
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="folio-modal__title">{title}</h2>
        <div className="folio-modal__body">{children}</div>
        <div className="folio-modal__actions">
          {secondaryAction ? (
            <Button variant="secondary" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          ) : null}
          {primaryAction ? (
            <Button onClick={primaryAction.onClick}>{primaryAction.label}</Button>
          ) : (
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
