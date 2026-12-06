import { useLayoutEffect, useRef } from 'react';
import { X } from '@phosphor-icons/react';
import { legalDocuments } from '../../data/site.js';
import { activateDialog } from '../../lib/dialog.js';
import { ui, cx } from '../../styles/ui.js';
import { Brand } from './Primitives.jsx';

/** The native modal and its exit controls mount before any lazy content. */
export default function DialogShell({ kind, onClose, children }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const isMenu = kind === 'menu';
  const isDemo = kind === 'demo';
  const title = isMenu
    ? 'Explore Varna'
    : isDemo
      ? 'See Varna in action'
      : legalDocuments[kind].title;

  useLayoutEffect(() => {
    return activateDialog(dialogRef.current, document.body, document.activeElement);
  }, []);

  useLayoutEffect(() => {
    closeRef.current.focus();
  }, [kind]);

  function containFocus(event) {
    // Preserve the native video player's own keyboard sequence.
    if (event.key !== 'Tab' || isDemo) return;
    const items = [
      ...dialogRef.current.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]'),
    ].filter((item) => item.getClientRects().length);
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <dialog
      data-lenis-prevent
      id="site-dialog"
      className={cx(
        'border-0 p-0 text-ink shadow-dialog backdrop:bg-black/60 backdrop:backdrop-blur-xl open:animate-dialog-in',
        isMenu
          ? 'fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none rounded-none bg-white/96 backdrop-blur-2xl'
          : 'm-auto max-h-[calc(100dvh-3rem)] max-w-[calc(100vw-2rem)] rounded-3xl bg-surface',
        !isMenu && (isDemo ? 'w-100' : 'w-heading'),
      )}
      ref={dialogRef}
      aria-labelledby="dialog-title"
      onKeyDown={containFocus}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={cx('flex max-h-[inherit] flex-col', isMenu && 'h-full')}>
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-4 py-3 md:gap-6 md:px-6 md:py-4">
          {isMenu && <Brand onClick={onClose} />}
          <h2 id="dialog-title" className={isMenu ? 'sr-only' : ui.titleSmall}>
            {title}
          </h2>
          <button
            ref={closeRef}
            data-dialog-close
            className={ui.iconButton}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
