import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  titleId: string;
  position?: "center" | "right" | "bottom";
  className?: string;
}

const POSITIONS = {
  center: "md:inset-0 md:m-auto",

  right: `
    md:top-32 md:right-10
    md:bottom-auto md:left-auto
    md:m-0 lg:right-16
  `,

  bottom: `
    md:inset-x-0 md:bottom-0
    md:top-auto md:mx-auto md:my-0
  `,
};

export function Modal({
  isOpen,
  onClose,
  children,
  titleId,
  position = "right",
  className = "",
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className={`
        fixed inset-x-0 bottom-0 top-auto m-0
        w-full max-w-none
        max-h-[90dvh] overflow-y-auto
        rounded-t-xl border-0 bg-cream-50
        p-0 font-inter text-ink
        shadow-xl
        backdrop:bg-black/35
        md:w-96 md:rounded-lg
        ${POSITIONS[position]}
        ${className}
      `}
    >
      <div className="p-6">{children}</div>
    </dialog>
  );
}
