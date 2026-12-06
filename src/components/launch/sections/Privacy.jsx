import { Database, Globe, CheckCircle } from '@phosphor-icons/react';
import { privacyPoints } from '../../../data/site.js';
import { Reveal, SectionHeading } from '../Primitives.jsx';
import { ui, cx } from '../../../styles/ui.js';

export default function Privacy() {
  return (
    <section
      id="privacy"
      data-theme="dark"
      className={cx(ui.section, ui.dark)}
      aria-labelledby="privacy-heading"
    >
      <div className={ui.container}>
        <Reveal className="grid gap-6 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              editorial
              eyebrow="Your data"
              title={<span id="privacy-heading">What stays on your phone</span>}
            >
              Scanning, photos, history, and comparisons are local.
            </SectionHeading>
            <div className="flex items-start gap-3 text-sm/5 text-mint-bright">
              <Database size={24} aria-hidden="true" />
              <p>Your screening path works without an account or an internet connection.</p>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {privacyPoints.map(([title, text]) => (
              <div key={title}>
                <CheckCircle className="mb-3 text-mint-bright" size={24} aria-hidden="true" />
                <h3 className={ui.titleSmall}>{title}</h3>
                <p className={cx(ui.body, 'mt-2 text-muted')}>{text}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <p
          className={cx(
            ui.caption,
            'mt-8 flex items-start gap-3 border-t border-line pt-5 text-muted',
          )}
        >
          <Globe size={20} aria-hidden="true" />
          <span>
            Online services are separate: Clerk handles optional sign in; finding care opens an
            external service. Scans stay local and records remain separate between accounts.
          </span>
        </p>
      </div>
    </section>
  );
}
