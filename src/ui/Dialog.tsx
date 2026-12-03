import { useEffect, useRef, type ReactNode } from 'react';
import { IconButton } from './Button';

/**
 * Modal acessível sobre o <dialog> nativo: prende o foco, fecha com Esc e devolve o foco ao gatilho.
 * Clicar fora do painel também fecha.
 */
export function Dialog({
  open,
  onClose,
  labelledBy,
  children,
  className = '',
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      opener.current = document.activeElement;
      dialog.showModal();
      document.documentElement.classList.add('is-locked');
      dialog.scrollTop = 0;
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onClosed = () => {
      document.documentElement.classList.remove('is-locked');
      (opener.current as HTMLElement | null)?.focus?.();
      onClose();
    };
    dialog.addEventListener('close', onClosed);
    return () => dialog.removeEventListener('close', onClosed);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-labelledby={labelledBy}
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
    >
      <div className="dialog__panel">
        <div className="dialog__close">
          <IconButton icon="close" label="Fechar" onClick={() => ref.current?.close()} />
        </div>
        {open && children}
      </div>
    </dialog>
  );
}
