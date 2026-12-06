import { lazy, Suspense, useState } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DialogShell from '../src/components/launch/DialogShell.jsx';
import SmoothScrolling from '../src/components/SmoothScrolling.jsx';
import { useMotionPreference } from '../src/hooks/useMotionPreference.js';

const { controllers } = vi.hoisted(() => ({ controllers: [] }));
vi.mock('lenis', () => ({
  default: class {
    constructor() {
      this.resize = vi.fn();
      this.reset = vi.fn();
      this.scrollTo = vi.fn();
      this.start = vi.fn();
      this.stop = vi.fn();
      this.destroy = vi.fn();
      controllers.push(this);
    }
  },
}));

let frames;
let media;
let reduced;
const NeverLoaded = lazy(() => new Promise(() => {}));

beforeEach(() => {
  frames = new Map();
  let frameId = 0;
  reduced = false;
  media = new EventTarget();
  Object.defineProperty(media, 'matches', { get: () => reduced });
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => media),
  );
  vi.stubGlobal('requestAnimationFrame', (callback) => {
    frames.set(++frameId, callback);
    return frameId;
  });
  vi.stubGlobal('cancelAnimationFrame', (id) => frames.delete(id));
  Object.defineProperty(document, 'fonts', {
    configurable: true,
    value: { ready: Promise.resolve() },
  });
  // jsdom does not implement the native dialog methods or top-layer behavior.
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
    configurable: true,
    value() {
      this.setAttribute('open', '');
    },
  });
  Object.defineProperty(HTMLDialogElement.prototype, 'close', {
    configurable: true,
    value() {
      this.removeAttribute('open');
    },
  });
  Element.prototype.scrollIntoView = vi.fn();
  window.history.replaceState(null, '', '/');
  document.body.style.overflow = '';
  controllers.length = 0;
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function nextFrame() {
  await act(async () => {
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach((callback) => callback());
  });
}

function setReducedMotion(value) {
  act(() => {
    reduced = value;
    media.dispatchEvent(new Event('change'));
  });
}

function DialogHarness() {
  const [kind, setKind] = useState(null);
  return (
    <>
      <SmoothScrolling paused={kind !== null} />
      <button onClick={() => setKind('menu')}>Open menu</button>
      <section id="hero">
        <button>Hero action</button>
      </section>
      {kind && (
        <DialogShell kind={kind} onClose={() => setKind(null)}>
          <Suspense fallback={<p role="status">Loading navigation</p>}>
            <NeverLoaded />
          </Suspense>
        </DialogShell>
      )}
    </>
  );
}

describe('dialog shell while lazy contents are still pending', () => {
  it.each(['Close button', 'Escape'])(
    '%s closes immediately and restores the opener',
    async (exit) => {
      const user = userEvent.setup();
      render(<DialogHarness />);
      const trigger = screen.getByRole('button', { name: 'Open menu' });
      await user.click(trigger);

      expect(screen.getByRole('dialog', { name: 'Explore Varna' }).open).toBe(true);
      expect(screen.getByRole('status').textContent).toBe('Loading navigation');
      expect(document.body.style.overflow).toBe('hidden');
      expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Close dialog' }));
      expect(controllers[0].stop).toHaveBeenCalled();

      if (exit === 'Escape') {
        // jsdom has no native Escape-to-cancel behavior; dispatch the browser's cancel event.
        fireEvent(screen.getByRole('dialog'), new Event('cancel', { cancelable: true }));
      } else await user.click(screen.getByRole('button', { name: 'Close dialog' }));

      expect(screen.queryByRole('dialog')).toBeNull();
      expect(document.body.style.overflow).toBe('');
      expect(document.activeElement).toBe(trigger);
      expect(controllers[0].start).toHaveBeenCalledTimes(2);
    },
  );

  it('the menu logo closes the modal, releases scrolling, and focuses the hero', async () => {
    const user = userEvent.setup();
    render(<DialogHarness />);
    await nextFrame();
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    await user.click(screen.getByRole('link', { name: 'Project Varna home' }));
    await nextFrame();

    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.body.style.overflow).toBe('');
    expect(window.location.hash).toBe('#hero');
    expect(document.activeElement).toBe(document.getElementById('hero'));
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Hero action' }));
  });
});

function NavigationHarness() {
  return (
    <>
      <SmoothScrolling paused={false} />
      <a href="#faq">FAQ</a>
      <button>Earlier action</button>
      <section id="faq">
        <button>First question</button>
      </section>
      <a href="#authored">Authored focus target</a>
      <section id="authored" tabIndex={-1}>
        <button>Authored target action</button>
      </section>
    </>
  );
}

describe('same-page keyboard navigation', () => {
  it.each([false, true])(
    'continues within the destination when reduced motion is %s',
    async (reduce) => {
      reduced = reduce;
      const user = userEvent.setup();
      render(<NavigationHarness />);
      await nextFrame();
      screen.getByRole('link', { name: 'FAQ', exact: true }).focus();
      await user.keyboard('{Enter}');
      await nextFrame();

      const section = document.getElementById('faq');
      expect(window.location.hash).toBe('#faq');
      expect(document.activeElement).toBe(section);
      if (reduce) {
        expect(controllers).toHaveLength(0);
        expect(section.scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' });
      } else {
        expect(controllers[0].scrollTo).toHaveBeenLastCalledWith(section, {
          force: true,
          immediate: true,
        });
      }
      await user.tab();
      expect(document.activeElement).toBe(screen.getByRole('button', { name: 'First question' }));
      expect(section.hasAttribute('tabindex')).toBe(false);
    },
  );

  it('preserves an authored tabindex after focus moves away', async () => {
    const user = userEvent.setup();
    render(<NavigationHarness />);
    await nextFrame();
    await user.click(screen.getByRole('link', { name: 'Authored focus target' }));
    await nextFrame();
    await user.tab();
    expect(document.getElementById('authored').getAttribute('tabindex')).toBe('-1');
  });

  it('updates motion live, preserves mounted content, and keeps native anchor focus', async () => {
    function PreferenceHarness() {
      const reduce = useMotionPreference();
      return (
        <>
          <output aria-label="Motion preference">{reduce ? 'Reduced' : 'Full'}</output>
          <NavigationHarness />
        </>
      );
    }
    const user = userEvent.setup();
    render(<PreferenceHarness />);
    await nextFrame();
    const question = screen.getByRole('button', { name: 'First question' });
    question.focus();
    const originalController = controllers[0];

    setReducedMotion(true);
    expect(screen.getByLabelText('Motion preference').textContent).toBe('Reduced');
    expect(originalController.destroy).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'First question' })).toBe(question);
    expect(document.activeElement).toBe(question);

    await user.click(screen.getByRole('link', { name: 'FAQ', exact: true }));
    await nextFrame();
    expect(document.activeElement).toBe(document.getElementById('faq'));
    expect(originalController.scrollTo).not.toHaveBeenCalled();

    setReducedMotion(false);
    expect(screen.getByLabelText('Motion preference').textContent).toBe('Full');
    expect(controllers).toHaveLength(2);
    expect(controllers[1].start).toHaveBeenCalledOnce();
    expect(document.activeElement).toBe(document.getElementById('faq'));
  });
});
