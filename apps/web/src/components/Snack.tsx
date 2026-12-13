import { X } from 'lucide-react';
import type { ReactNode } from 'react';

export function Snack({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  if (!open) {
    return null;
  }
  return (
    <div className="fixed right-4 bottom-4 z-20 flex items-center gap-3 rounded bg-emerald-700 px-4 py-3 text-white">
      <p>{children}</p>
      <button type="button" aria-label="close" onClick={onClose}>
        <X size={16} />
      </button>
    </div>
  );
}
