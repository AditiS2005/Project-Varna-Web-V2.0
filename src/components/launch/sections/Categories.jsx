import { CaretDown, Info, WarningCircle } from '@phosphor-icons/react';
import { tiers } from '../../../data/site.js';
import { Reveal, SectionHeading } from '../Primitives.jsx';
import { ui, cx } from '../../../styles/ui.js';

export default function Categories() {
  return (
    <section
      id="categories"
      className={cx(ui.section, ui.container)}
      aria-labelledby="categories-heading"
    >
      <Reveal>
        <SectionHeading
          eyebrow="Understanding a result"
          title={<span id="categories-heading">What the labels mean</span>}
        >
          Category and risk labels describe the model’s output. A confidence percentage is not a
          measure of clinical accuracy.
        </SectionHeading>
        <p className={cx(ui.caption, 'mb-6 flex items-start gap-3 text-muted')}>
          <Info className="text-teal" size={20} aria-hidden="true" />
          Varna cannot confirm or rule out skin cancer. Only a dermatologist can confirm what a
          lesion is.
        </p>
        <details className={ui.disclosure}>
          <summary className={ui.disclosureSummary}>
            <span>Explore the eight categories</span>
            <CaretDown
              className="transition-transform duration-500 ease-varna group-open:rotate-180"
              size={20}
              aria-hidden="true"
            />
          </summary>
          <div className="grid gap-4 border-t border-line p-4 sm:grid-cols-2 lg:grid-cols-4 md:p-6">
            {tiers.map((tier) => {
              const Icon = tier.name === 'Critical' || tier.name === 'High' ? WarningCircle : Info;
              return (
                <div className="rounded-xl border border-line bg-soft p-4" key={tier.name}>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <h3 className={ui.titleSmall}>{tier.name}</h3>
                    <Icon className="text-muted" size={20} aria-hidden="true" />
                  </div>
                  <p className={cx(ui.caption, 'text-muted')}>{tier.text}</p>
                  <ul className="mt-4 flex flex-col gap-3">
                    {tier.categories.map(([name, code]) => (
                      <li className="flex items-start justify-between gap-2" key={code}>
                        <span className={ui.caption}>{name}</span>
                        <span
                          className={cx(
                            ui.captionSmall,
                            'rounded-sm bg-white px-1 py-0.5 text-muted',
                          )}
                        >
                          {code}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </details>
      </Reveal>
    </section>
  );
}
