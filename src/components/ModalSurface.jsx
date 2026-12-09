import { useLayoutEffect, useRef } from "react";

// The browser handles the focus boundary, background inertness and focus restoration.
export default function ModalSurface({ onDismiss, children, className = "", ...props }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
      return () => dialog.close();
    }
    dialog.open = true;
    return () => { dialog.open = false; };
  }, []);

  return (
    <dialog {...props} ref={ref} className={`modal-surface ${className}`}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onDismiss?.();
      }}>
      {children}
    </dialog>
  );
}
