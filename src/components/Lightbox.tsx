"use client";
import { useEffect, useRef } from "react";

/**
 * Native <dialog> lightbox: focus trap, Escape and inert background come from the browser.
 * Arrow keys / buttons move between items when `onPrev`/`onNext` are given.
 */
export function Lightbox({
  open,
  onClose,
  onPrev,
  onNext,
  label,
  counter,
  children,
}: {
  open: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  label: string;
  counter?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const returnTo = useRef<Element | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      returnTo.current = document.activeElement;
      d.showModal();
      document.documentElement.classList.add("no-scroll");
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onDialogClose = () => {
      document.documentElement.classList.remove("no-scroll");
      (returnTo.current as HTMLElement | null)?.focus?.();
      onClose();
    };
    d.addEventListener("close", onDialogClose);
    return () => d.removeEventListener("close", onDialogClose);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={label}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" && onPrev) {
          e.preventDefault();
          onPrev();
        } else if (e.key === "ArrowRight" && onNext) {
          e.preventDefault();
          onNext();
        }
      }}
    >
      {open ? (
        <div className="lightbox__frame">
          <div className="lightbox__bar">
            {counter ? <span className="mono-label mono-label--dark">{counter}</span> : <span />}
            <div className="lightbox__actions">
              {onPrev ? (
                <button type="button" className="lb-btn" onClick={onPrev} aria-label="Previous item">
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
                </button>
              ) : null}
              {onNext ? (
                <button type="button" className="lb-btn" onClick={onNext} aria-label="Next item">
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
                </button>
              ) : null}
              <button type="button" className="lb-btn" onClick={() => ref.current?.close()} aria-label="Close" autoFocus>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" /></svg>
              </button>
            </div>
          </div>
          <div className="lightbox__content">{children}</div>
        </div>
      ) : null}
    </dialog>
  );
}
