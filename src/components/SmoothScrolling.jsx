import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { useMotionPreference } from '../hooks/useMotionPreference.js';
import { getLocalAnchor } from '../lib/anchorNavigation.js';
import { focusNavigationTarget } from '../lib/focusNavigationTarget.js';

/** One navigation path for smooth scrolling, native scrolling, and keyboard focus. */
export default function SmoothScrolling({ paused }) {
  const controller = useRef(null);
  const initialFragmentRestored = useRef(false);
  const reduceMotion = useMotionPreference();

  useEffect(() => {
    const lenis = reduceMotion
      ? null
      : new Lenis({
          autoRaf: true,
          lerp: 0.1,
          smoothWheel: true,
          syncTouch: false,
          respectReducedMotion: true,
        });
    controller.current = lenis;
    let navigationFrame;
    let disposed = false;

    function navigate(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = event.target.closest?.('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      const anchor = getLocalAnchor(link.href, window.location.href);
      const target = anchor && document.getElementById(anchor.id);
      if (!target) return;
      event.preventDefault();
      if (window.location.hash !== anchor.hash) window.history.pushState(null, '', anchor.hash);
      cancelAnimationFrame(navigationFrame);
      // A closing menu first releases the modal's lock and restores its opener.
      navigationFrame = requestAnimationFrame(() => {
        focusNavigationTarget(target);
        if (lenis) {
          lenis.resize();
          lenis.scrollTo(target, { force: true, immediate: event.detail === 0 });
        } else {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      });
    }

    function restoreFragment() {
      lenis?.resize();
      lenis?.reset();
      const anchor = getLocalAnchor(window.location.href, window.location.href);
      const target = anchor && document.getElementById(anchor.id);
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
      else target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }

    function restoreInitialFragment() {
      if (initialFragmentRestored.current) return;
      document.fonts.ready.then(() => {
        if (disposed) return;
        cancelAnimationFrame(navigationFrame);
        navigationFrame = requestAnimationFrame(() => {
          restoreFragment();
          initialFragmentRestored.current = true;
        });
      });
    }

    document.addEventListener('click', navigate);
    window.addEventListener('hashchange', restoreFragment);
    if (document.readyState === 'complete') restoreInitialFragment();
    else window.addEventListener('load', restoreInitialFragment, { once: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(navigationFrame);
      document.removeEventListener('click', navigate);
      window.removeEventListener('hashchange', restoreFragment);
      window.removeEventListener('load', restoreInitialFragment);
      lenis?.destroy();
      controller.current = null;
    };
  }, [reduceMotion]);

  useEffect(() => {
    const lenis = controller.current;
    if (!lenis) return;
    if (paused) lenis.stop();
    else lenis.start();
  }, [paused, reduceMotion]);

  return null;
}
