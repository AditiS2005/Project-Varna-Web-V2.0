import { useState } from 'react';
import { getNextTabIndex } from '../lib/tabNavigation.js';

/** Shared roving focus for the screen gallery and engineering pipeline. */
export function useTabs(items, idPrefix) {
  const [selected, setSelected] = useState(0);

  function onKeyDown(event) {
    const next = getNextTabIndex(event.key, selected, items.length);
    if (next === null) return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(idPrefix + items[next].id)?.focus();
  }

  return { selected, setSelected, onKeyDown };
}
