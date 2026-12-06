import { Reveal } from '../Primitives.jsx';
import { ui, cx } from '../../../styles/ui.js';

export default function WhyVarna() {
  return (
    <section id="why-varna" className={cx(ui.section, ui.container)} aria-labelledby="why-heading">
      <Reveal className="grid items-start gap-4 md:grid-cols-2 md:gap-12">
        <div>
          <p className={cx(ui.eyebrow, 'mb-3')}>Why Varna</p>
          <h2 id="why-heading" className={ui.sectionTitle}>
            A starting point for a spot you’ve noticed.
          </h2>
        </div>
        <p className={cx(ui.body, 'text-muted md:pt-7')}>
          Keep a photo and notes, understand the app’s screening signal, and bring a record to a
          dermatologist. Varna supports awareness while you seek professional evaluation.
        </p>
      </Reveal>
    </section>
  );
}
