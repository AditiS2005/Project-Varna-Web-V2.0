import { Camera, Scan, ClockCounterClockwise, MapPin } from '@phosphor-icons/react';
import { benefits } from '../../../data/site.js';
import { Reveal, SectionHeading } from '../Primitives.jsx';
import { ui, cx } from '../../../styles/ui.js';

const icons = { camera: Camera, result: Scan, history: ClockCounterClockwise, doctor: MapPin };

export default function Benefits() {
  return (
    <section id="features" className={cx(ui.section, 'bg-soft')} aria-labelledby="features-heading">
      <div className={ui.container}>
        <Reveal>
          <SectionHeading
            eyebrow="Made for everyday use"
            title={<span id="features-heading">What you can do with Varna</span>}
          />
        </Reveal>
        <div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = icons[benefit.icon];
            return (
              <Reveal
                key={benefit.title}
                delay={(index % 2) * 0.06}
                className="flex items-start gap-4 border-t border-line pt-6"
              >
                <span className={ui.featureIcon}>
                  <Icon size={24} aria-hidden="true" />
                </span>
                <div>
                  <h3 className={ui.titleSmall}>{benefit.title}</h3>
                  <p className={cx(ui.body, 'mt-2 max-w-copy text-muted')}>{benefit.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
