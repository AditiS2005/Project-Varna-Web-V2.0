// Only mounted, open dialogs acquire the lock. Cleanup restores the previous style.
export function lockPage(body) {
  const previous = body.style.overflow;
  body.style.overflow = 'hidden';
  return () => {
    body.style.overflow = previous;
  };
}

export function activateDialog(dialog, body, returnFocus) {
  const unlock = lockPage(body);
  try {
    if (!dialog.open) dialog.showModal();
  } catch (error) {
    unlock();
    throw error;
  }
  return () => {
    if (dialog.open) dialog.close();
    unlock();
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  };
}
