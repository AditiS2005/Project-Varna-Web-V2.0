import { Check, AndroidLogo } from '@phosphor-icons/react';
import { site, getReleaseStatus, releaseAvailable } from '../../../data/site.js';
import { DemoButton, Phone } from '../Primitives.jsx';
import { ui, cx } from '../../../styles/ui.js';

export default function Hero({ onDemo }) {
  const available = releaseAvailable();
  return (
    <section id="hero" aria-labelledby="hero-heading" className="py-8 md:py-10">
      <div
        className={cx(
          ui.container,
          'grid items-center gap-6 md:grid-cols-[1.1fr_1fr] md:gap-8 lg:gap-12',
        )}
      >
        <div className="text-center md:text-left">
          <p className={cx(ui.eyebrow, 'mb-4')}>Offline skin screening mobile app</p>
          <h1
            className={cx(ui.heading1, 'mx-auto max-w-heading md:mx-0 md:max-lg:text-heading')}
            id="hero-heading"
          >
            Skin screening that stays on your phone
          </h1>
          <p className={cx(ui.body, 'mx-auto mt-4 max-w-copy text-muted md:mx-0 lg:mt-6')}>
            {site.introduction}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <DemoButton onClick={onDemo} />
            <span className={ui.releaseNote}>
              <AndroidLogo size={20} aria-hidden="true" />
              {site.release.minimumAndroid}
            </span>
          </div>
          <p className={cx(ui.caption, 'mt-3 text-muted')}>
            <span className="font-semibold text-ink">{getReleaseStatus()}</span>
            {' · '}
            {available ? 'The beta APK is ready to download.' : 'APK coming soon.'}
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-2 text-sm/5 text-muted md:justify-start">
            {['Free forever', 'Works offline', 'No uploads'].map((text) => (
              <li key={text} className="inline-flex items-center gap-1.5">
                <Check className="text-teal" size={16} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <figure className="relative isolate mx-auto flex w-full max-w-120 flex-col items-center gap-3 rounded-device bg-mint px-4 py-4 md:gap-4 md:py-8">
          <span className={cx(ui.caption, 'text-teal')}>Guided capture · Development build</span>
          <Phone
            asset="capture"
            eager
            elevated
            className="max-w-60 md:max-w-64"
            alt="Varna’s guided photo capture screen from a development build"
          />
          <figcaption className={cx(ui.caption, 'max-w-80 text-center text-muted')}>
            Take or choose a photo and add context before screening. Varna is an awareness aid, not
            a diagnosis.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
