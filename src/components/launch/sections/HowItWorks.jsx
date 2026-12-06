import { ui, cx } from '../../../styles/ui.js';
import { steps } from '../../../data/site.js';
import { Reveal, SectionHeading } from '../Primitives.jsx';

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className={cx(ui.section, ui.container)}
      aria-labelledby="how-heading"
    >
      <Reveal>
        <SectionHeading
          eyebrow="How it works"
          title={<span id="how-heading">From a photo to a saved record</span>}
          align="center"
        >
          Four steps, at your own pace.
        </SectionHeading>
      </Reveal>
      <div className="grid gap-6 xs:grid-cols-2 md:grid-cols-4">
        {steps.map(([title, text], index) => (
          <Reveal
            className="relative grid grid-cols-[3rem_1fr] gap-x-4 xs:block"
            delay={index * 0.06}
            key={title}
          >
            <span
              className={cx(
                'row-span-2 flex size-12 items-center justify-center rounded-full bg-mint text-teal xs:mb-6',
                ui.captionSmall,
              )}
              aria-label={'Step ' + (index + 1)}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className={cx(ui.titleSmall, 'mb-2 xs:mb-3')}>{title}</h3>
            <p className={cx(ui.body, 'col-start-2 text-muted')}>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
