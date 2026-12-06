import { ui, cx } from '../../../styles/ui.js';
import { AndroidLogo } from '@phosphor-icons/react';
import { site, releaseAvailable, getReleaseStatus } from '../../../data/site.js';
import { DemoButton, Reveal } from '../Primitives.jsx';

export default function Download({ onDemo }) {
  const available = releaseAvailable();
  return (
    <section
      id="download"
      className={cx(ui.section, ui.container)}
      aria-labelledby="download-heading"
    >
      <Reveal className="flex flex-col items-center gap-6 rounded-3xl bg-mint px-6 py-10 text-center md:rounded-device md:px-8 md:py-12">
        <div className="mb-2 -rotate-8 rounded-3xl border border-line-mint bg-white p-2 shadow-icon [&>img]:rounded-2xl">
          <img src={site.assets.appIcon} alt="" width="64" height="64" loading="lazy" />
        </div>
        <p className={ui.eyebrow}>Release status</p>
        <h2 className={ui.heading2} id="download-heading">
          {available ? 'Get Varna for Android.' : 'Varna is on its way.'}
        </h2>
        <p className={cx(ui.body, 'text-muted')}>
          Free forever. No account needed to scan.
          <br />
          {available ? 'The Android beta is ready to download.' : 'The Android APK is coming soon.'}
        </p>
        <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:gap-6">
          {available ? (
            <a className={cx(ui.button, ui.primary)} href={site.release.url}>
              Download APK
            </a>
          ) : (
            <DemoButton onClick={onDemo} />
          )}
          <span className={ui.releaseNote}>
            <AndroidLogo size={18} aria-hidden="true" />
            {site.release.minimumAndroid}
          </span>
        </div>
        {available ? (
          <>
            <p className={cx(ui.caption, 'text-muted')}>
              Version {site.release.version} · {site.release.size}
            </p>
            <details className="max-w-copy rounded-2xl border border-line-strong p-4 text-left [&>ol]:list-decimal [&>ol]:py-4 [&>ol]:pl-6">
              <summary>How to install the APK</summary>
              <ol>
                <li>Download the APK on your Android phone.</li>
                <li>Allow installation from your browser or file manager when Android asks.</li>
                <li>Open the downloaded file and tap Install.</li>
              </ol>
              <p>Android may show a warning because the app is installed outside the Play Store.</p>
            </details>
          </>
        ) : (
          <span
            className={cx(
              'rounded-full border border-line-strong px-4 py-2 text-muted',
              ui.caption,
            )}
          >
            {getReleaseStatus()} · APK coming soon
          </span>
        )}
      </Reveal>
    </section>
  );
}
