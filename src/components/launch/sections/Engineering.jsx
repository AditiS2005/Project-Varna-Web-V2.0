import { Camera, ShieldCheck, Cpu, ChartDonut, Database, CaretDown } from '@phosphor-icons/react';
import { engineering } from '../../../data/engineering.js';
import { useTabs } from '../../../hooks/useTabs.js';
import { Reveal, SectionHeading, SourceLink } from '../Primitives.jsx';
import { ui, cx } from '../../../styles/ui.js';

const icons = {
  camera: Camera,
  shield: ShieldCheck,
  cpu: Cpu,
  chart: ChartDonut,
  database: Database,
};

export default function Engineering() {
  const { selected, setSelected, onKeyDown } = useTabs(engineering.pipeline, 'pipeline-tab-');
  const step = engineering.pipeline[selected];
  const ActiveIcon = icons[step.icon];
  return (
    <section
      id="specs"
      data-theme="dark"
      className={cx(ui.section, ui.dark)}
      aria-labelledby="specs-heading"
    >
      <div className={ui.container}>
        <Reveal>
          <SectionHeading
            eyebrow={engineering.eyebrow}
            title={<span id="specs-heading">{engineering.heading.join(' ')}</span>}
          >
            {engineering.introduction}
          </SectionHeading>
        </Reveal>
        <Reveal>
          <p className={cx(ui.caption, 'mb-4 text-muted')}>Five stages. Select one to explore.</p>
          <div
            className="grid gap-2 md:grid-cols-5"
            role="tablist"
            aria-label="Screening pipeline stages"
            onKeyDown={onKeyDown}
          >
            {engineering.pipeline.map((item, index) => {
              const Icon = icons[item.icon];
              return (
                <button
                  key={item.id}
                  id={'pipeline-tab-' + item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected === index}
                  aria-controls="pipeline-panel"
                  tabIndex={selected === index ? 0 : -1}
                  onClick={() => setSelected(index)}
                  className="flex min-h-14 min-w-0 items-center gap-3 rounded-xl border border-icon-line bg-night-raised px-4 py-3 text-left transition-colors duration-300 ease-varna hover:bg-night-card aria-selected:border-mint-bright aria-selected:bg-night-card md:flex-col md:items-start"
                >
                  <Icon className="text-mint-bright" size={24} aria-hidden="true" />
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className={ui.titleBase}>{item.title}</span>
                    <span className={cx(ui.caption, 'text-muted')}>{item.summary}</span>
                  </span>
                  <span
                    className={cx(ui.captionSmall, 'text-mint-bright md:hidden')}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
          <div
            id="pipeline-panel"
            className="mt-4 flex items-start gap-4 rounded-xl bg-night-raised p-5 md:p-6"
            role="tabpanel"
            aria-labelledby={'pipeline-tab-' + step.id}
            tabIndex={0}
          >
            <ActiveIcon
              className="mt-1 hidden text-mint-bright sm:block"
              size={28}
              aria-hidden="true"
            />
            <div className="max-w-heading">
              <h3 className={ui.titleSmall}>{step.title}</h3>
              <p className={cx(ui.body, 'mt-2 text-muted')}>{step.detail}</p>
              <span className={cx(ui.caption, 'mt-3 inline-block text-mint-bright')}>
                {step.technology}
              </span>
            </div>
          </div>
        </Reveal>
        <details className={cx(ui.disclosure, 'mt-6')}>
          <summary className={ui.disclosureSummary}>
            <span>Technical details</span>
            <CaretDown
              className="transition-transform duration-500 ease-varna group-open:rotate-180"
              size={20}
              aria-hidden="true"
            />
          </summary>
          <div className="grid gap-6 border-t border-line p-5 sm:grid-cols-2 lg:grid-cols-4 md:p-6">
            {engineering.stack.map((group) => (
              <div key={group.name}>
                <h3 className={ui.titleSmall}>{group.name}</h3>
                <p className={cx(ui.caption, 'mt-2 text-muted')}>{group.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.technologies.map((name) => (
                    <li
                      className={cx(ui.caption, 'rounded-lg border border-icon-line px-2 py-1')}
                      key={name}
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
        <SourceLink className="mt-6" />
      </div>
    </section>
  );
}
