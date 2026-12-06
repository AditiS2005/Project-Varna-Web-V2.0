/** Move both focus and the next Tab stop to the selected section.
 * Temporary tabindex makes ordinary sections focusable without adding a Tab stop.
 */
export function focusNavigationTarget(target) {
  if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) {
    target.setAttribute('tabindex', '-1');
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  }
  target.focus({ preventScroll: true });
}
