import { ui, cx } from './styles/ui.js';
import { Component, lazy, Suspense, useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import LaunchPage from './components/launch/LaunchPage';
import SmoothScrolling from './components/SmoothScrolling.jsx';
import { Brand } from './components/launch/Primitives';
import DialogShell from './components/launch/DialogShell.jsx';
import { useMotionPreference } from './hooks/useMotionPreference.js';

const SiteDialog = lazy(() => import('./components/launch/SiteDialog'));

class DialogBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed)
      return (
        <div className="flex flex-col items-start gap-4 p-6" role="alert">
          <p>The dialog could not load. Reload the page to try again.</p>
          <button
            className={cx(ui.button, ui.secondary)}
            type="button"
            onClick={() => window.location.reload()}
          >
            Reload page
          </button>
          <button className={ui.button} type="button" onClick={this.props.onClose}>
            Dismiss
          </button>
        </div>
      );
    return this.props.children;
  }
}

export default function App() {
  const reduceMotion = useMotionPreference();
  const [dialog, setDialog] = useState(null);
  const openDialog = useCallback((kind) => setDialog(kind), []);
  const closeDialog = useCallback(() => setDialog(null), []);
  const notFound =
    typeof window !== 'undefined' &&
    window.location.pathname !== '/' &&
    window.location.pathname !== '/index.html';
  return (
    <MotionConfig reducedMotion={reduceMotion ? 'always' : 'never'}>
      <SmoothScrolling paused={dialog !== null} />
      <a
        href="#main-content"
        className="fixed top-2 left-4 z-100 -translate-y-[200%] rounded-lg bg-ink px-4 py-3 text-white focus:translate-y-0"
      >
        Skip to main content
      </a>
      {notFound ? (
        <main
          id="main-content"
          className="flex min-h-dvh flex-col items-center justify-center gap-6 p-8 text-center [&>p]:max-w-copy"
          tabIndex={-1}
        >
          <Brand />
          <p className={ui.eyebrow}>Page not found</p>
          <h1 className={ui.heading1}>A small detour.</h1>
          <p className={cx(ui.body, 'text-muted')}>
            This page is not here. Head back to explore Project Varna.
          </p>
          <a className={cx(ui.button, ui.primary)} href="/">
            Back to Varna
          </a>
        </main>
      ) : (
        <LaunchPage onOpen={openDialog} menuOpen={dialog === 'menu'} />
      )}
      {dialog && (
        <DialogShell kind={dialog} onClose={closeDialog}>
          <DialogBoundary onClose={closeDialog}>
            <Suspense
              fallback={
                <p className={cx(ui.caption, 'p-6 text-muted')} role="status">
                  Opening{' '}
                  {dialog === 'menu'
                    ? 'navigation'
                    : dialog === 'demo'
                      ? 'walkthrough'
                      : 'document'}
                  …
                </p>
              }
            >
              <SiteDialog key={dialog} kind={dialog} onClose={closeDialog} onOpen={openDialog} />
            </Suspense>
          </DialogBoundary>
        </DialogShell>
      )}
      <Analytics />
    </MotionConfig>
  );
}
