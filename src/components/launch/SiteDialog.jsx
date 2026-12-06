import { useState } from 'react';
import { Play, ShieldCheck } from '@phosphor-icons/react';
import {
  legalDocuments,
  navigation,
  site,
  releaseAvailable,
  getReleaseStatus,
} from '../../data/site.js';
import { ui, cx } from '../../styles/ui.js';

function DemoVideo({ onClose }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="overflow-y-auto bg-night text-white">
      {failed ? (
        <div className="flex flex-col gap-6 p-8">
          <p className={ui.titleSmall}>The walkthrough could not load.</p>
          <p>Refresh the page to try again, or explore the app screens below.</p>
          <a href="#screens" className={cx(ui.button, ui.secondary)} onClick={onClose}>
            Explore app screens
          </a>
        </div>
      ) : (
        <video
          className="h-auto max-h-[calc(100dvh-11rem)] w-full bg-black object-contain"
          controls
          autoPlay
          muted
          playsInline
          preload="metadata"
          width="1080"
          height="2352"
          poster={site.assets.capture}
          src={site.assets.video}
          onError={() => setFailed(true)}
          aria-label="Varna app walkthrough recording"
        />
      )}
      <p className={cx(ui.caption, 'px-4 py-3 text-center text-muted-inverse')}>
        Development build walkthrough · Silent screen recording
      </p>
    </div>
  );
}

/** Lazy contents only: DialogShell owns focus, scroll locking, and exit controls. */
export default function SiteDialog({ kind, onClose, onOpen }) {
  const doc = legalDocuments[kind];
  return kind === 'menu' ? (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-8">
      <p className={cx(ui.eyebrow, 'mb-4 md:mb-6')}>Explore Varna</p>
      <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
        {navigation.map(([label, href], index) => (
          <a
            className="animate-menu-in py-2 text-3xl/9 [animation-delay:var(--item-delay)]"
            key={href}
            href={href}
            onClick={onClose}
            style={{ '--item-delay': index * 60 + 'ms' }}
          >
            {label}
          </a>
        ))}
        <a
          className="animate-menu-in py-2 text-3xl/9 [animation-delay:var(--item-delay)]"
          href="#download"
          onClick={onClose}
          style={{ '--item-delay': '300ms' }}
        >
          Release status
        </a>
      </nav>
      <div className="mt-auto flex flex-col items-start gap-6 pt-8 text-muted">
        <p className={ui.caption}>Private skin screening. Built for Android.</p>
        <button className={cx(ui.button, ui.primary)} type="button" onClick={() => onOpen('demo')}>
          <Play size={16} weight="fill" aria-hidden="true" />
          Watch demo
        </button>
      </div>
    </div>
  ) : kind === 'demo' ? (
    <DemoVideo onClose={onClose} />
  ) : (
    <div className="overflow-y-auto p-6 md:p-8">
      <p className="flex items-center gap-2 text-sm/5 text-teal">
        <ShieldCheck size={20} aria-hidden="true" />
        Project Varna · {getReleaseStatus()}
      </p>
      {doc.sections.map(([heading, text]) => (
        <section className="my-8" key={heading}>
          <h3 className={cx(ui.title, 'mb-3')}>{heading}</h3>
          <p className={cx(ui.body, 'text-muted')}>
            {kind === 'terms' && heading === 'Project and beta status' && releaseAvailable()
              ? text.replace(
                  'The beta APK is not yet available from this website.',
                  'The beta APK is available from this website.',
                )
              : text}
          </p>
        </section>
      ))}
      <button className={cx(ui.button, ui.secondary)} type="button" onClick={onClose}>
        Close {doc.title.toLowerCase()}
      </button>
    </div>
  );
}
