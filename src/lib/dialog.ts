import type { Attachment } from 'svelte/attachments';

// Opens a modal and records the width of the scrollbar that app.css hides behind it.
export function openModal(dialog: HTMLDialogElement) {
  const root = document.documentElement;
  root.style.setProperty('--scrollbar-width', `${innerWidth - root.clientWidth}px`);
  dialog.showModal();
}

// Closes a modal on a backdrop click where <dialog closedby="any"> is not supported yet.
export const lightDismiss: Attachment<HTMLDialogElement> = (dialog) => {
  if ('closedBy' in HTMLDialogElement.prototype) return;

  const controller = new AbortController();
  const { signal } = controller;
  let pressedBackdrop = false;

  function isBackdrop({ target, clientX, clientY }: MouseEvent) {
    const { top, right, bottom, left } = dialog.getBoundingClientRect();
    return (
      target === dialog &&
      (clientX < left || clientX > right || clientY < top || clientY > bottom)
    );
  }

  // The press must start on the backdrop too, so a drag out of the dialog keeps it open.
  dialog.addEventListener(
    'pointerdown',
    (event) => {
      pressedBackdrop = isBackdrop(event);
    },
    { signal },
  );
  dialog.addEventListener(
    'click',
    (event) => {
      if (pressedBackdrop && isBackdrop(event)) dialog.close();
    },
    { signal },
  );
  return () => controller.abort();
};
