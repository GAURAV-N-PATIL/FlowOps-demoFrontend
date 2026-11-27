import { useId, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useModalDialog } from '../../hooks/useModalDialog';
import { GlassPanel } from '../ui/GlassPanel';
import { IconButton } from '../ui/IconButton';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Small element shown before the title (for example an icon). */
  leading?: ReactNode;
  children?: ReactNode;
}

/** Right-hand drawer on the native <dialog>: same focus, Escape and backdrop behavior as Modal. */
export function Drawer({ open, onClose, title, leading, children }: DrawerProps) {
  const { ref, onBackdropClick } = useModalDialog(open, onClose);
  const titleId = useId();

  return (
    <dialog ref={ref} className="drawer" aria-labelledby={titleId} onClose={onClose} onClick={onBackdropClick}>
      <GlassPanel className="drawer__panel">
        <div className="drawer__header">
          {leading}
          <h2 id={titleId} className="drawer__title">
            {title}
          </h2>
          <IconButton label="Close details" onClick={onClose} className="drawer__close">
            <X aria-hidden="true" />
          </IconButton>
        </div>
        {children}
      </GlassPanel>
    </dialog>
  );
}
