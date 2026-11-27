import { Maximize2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import { IconButton } from './IconButton';

interface PanelExpandButtonProps {
  /** Panel title, used for the accessible name: "Expand Active Workflow panel". */
  panelTitle: string;
  onClick: () => void;
  className?: string;
}

/** Round diagonal-arrows button at the top right of a dashboard panel. */
export function PanelExpandButton({ panelTitle, onClick, className }: PanelExpandButtonProps) {
  return (
    <IconButton label={`Expand ${panelTitle} panel`} onClick={onClick} className={cn('panel-expand', className)}>
      <Maximize2 aria-hidden="true" />
    </IconButton>
  );
}
