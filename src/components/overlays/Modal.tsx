import { useId, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useModalDialog } from '../../hooks/useModalDialog';
import { cn } from '../../utils/cn';
import { GlassPanel } from '../ui/GlassPanel';
import { IconButton } from '../ui/IconButton';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  /** Main content between the description and the footer. */
  body?: ReactNode;
  /** "wide" is for expanded dashboard panels. */
  size?: 'default' | 'wide';
  /** Footer actions. */
  children?: ReactNode;
}

/** Accessible centered dialog built on the native <dialog>. Backdrop click and Escape both close it. */
export function Modal({ open, onClose, title, description, body, size = 'default', children }: ModalProps) {
  const { ref, onBackdropClick } = useModalDialog(open, onClose);
  const titleId = useId();
  const descriptionId = useId();

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={onClose}
      onClick={onBackdropClick}
    >
      <GlassPanel className={cn('dialog__panel', size === 'wide' && 'dialog__panel--wide')}>
        <div className="dialog__header">
          <h2 id={titleId} className="dialog__title">
            {title}
          </h2>
          <IconButton label="Close dialog" onClick={onClose} className="dialog__close">
            <X aria-hidden="true" />
          </IconButton>
        </div>
        {description && (
          <p id={descriptionId} className="dialog__description">
            {description}
          </p>
        )}
        {body && <div className="dialog__body">{body}</div>}
        {children && <div className="dialog__footer">{children}</div>}
      </GlassPanel>
    </dialog>
  );
}
