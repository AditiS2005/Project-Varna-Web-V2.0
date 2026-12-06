import { ui, cx } from '../../../styles/ui.js';
import { useState } from 'react';
import { CaretDown } from '@phosphor-icons/react';
import { getFaq } from '../../../data/site.js';
import { Reveal, SectionHeading } from '../Primitives.jsx';

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className={cx(ui.section, 'bg-soft')} aria-labelledby="faq-heading">
      <div
        className={cx(
          ui.container,
          'grid items-start gap-8 md:grid-cols-[0.8fr_1fr] md:gap-12 lg:gap-20',
        )}
      >
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title={<span id="faq-heading">Questions before you begin</span>}
          >
            About screening, your data, and the upcoming Android release.
          </SectionHeading>
          <p className={cx(ui.caption, 'text-muted')}>
            Looking for the medical limitations? Start with “Is this a diagnosis?”
          </p>
        </Reveal>
        <div className="border-t border-line">
          {getFaq().map(([question, answer], index) => (
            <div className="border-b border-line" key={question}>
              <h3>
                <button
                  className="group flex w-full items-center justify-between gap-6 border-0 bg-transparent py-5 text-left"
                  id={'faq-question-' + index}
                  type="button"
                  aria-expanded={open === index}
                  aria-controls={'faq-answer-' + index}
                  onClick={() => setOpen(open === index ? null : index)}
                >
                  <span className={ui.titleBase}>{question}</span>
                  <CaretDown
                    className="transition-transform duration-500 ease-varna group-aria-expanded:rotate-180"
                    size={20}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div
                id={'faq-answer-' + index}
                role="region"
                aria-labelledby={'faq-question-' + index}
                hidden={open !== index}
              >
                <p className={cx(ui.body, 'text-muted animate-answer-in pr-6 pb-6')}>{answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
