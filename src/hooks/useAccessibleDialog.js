/* useAccessibleDialog.js — Focus trap, focus restore, Escape close, and body scroll lock */
import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function useAccessibleDialog(onClose, extraKeyHandler) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const extraKeyRef = useRef(extraKeyHandler);

  useEffect(() => {
    onCloseRef.current = onClose;
    extraKeyRef.current = extraKeyHandler;
  }, [onClose, extraKeyHandler]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialogEl = dialogRef.current;
    if (dialogEl) {
      const focusables = dialogEl.querySelectorAll(FOCUSABLE_SELECTOR);
      const first = focusables[0] || dialogEl;
      first.focus({ preventScroll: true });
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR));
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      extraKeyRef.current?.(event);
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, []);

  return dialogRef;
}
