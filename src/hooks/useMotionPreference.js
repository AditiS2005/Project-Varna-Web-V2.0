import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';

function getMediaQuery() {
  return typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query) : null;
}

function subscribe(onChange) {
  const media = getMediaQuery();
  media?.addEventListener('change', onChange);
  return () => media?.removeEventListener('change', onChange);
}

function getSnapshot() {
  return getMediaQuery()?.matches ?? false;
}

function getServerSnapshot() {
  return true;
}

/** React to preference changes without reloading or remounting page content. */
export function useMotionPreference() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
