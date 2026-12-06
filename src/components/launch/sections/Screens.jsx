import { CaretLeft, CaretRight, Info } from '@phosphor-icons/react';
import { useTabs } from '../../../hooks/useTabs.js';
import { screens } from '../../../data/site.js';
import { Phone, Reveal, SectionHeading } from '../Primitives.jsx';
import { ui, cx } from '../../../styles/ui.js';

export default function Screens() {
  const { selected, setSelected, onKeyDown } = useTabs(screens, 'screen-tab-');
  const screen = screens[selected];
  function changeScreen(direction) {
    setSelected((selected + direction + screens.length) % screens.length);
  }
  return (
    <section id="screens" className={cx(ui.section, 'bg-mint')} aria-labelledby="screens-heading">
      <div
        className={cx(ui.container, 'grid gap-6 md:grid-cols-2 md:items-start md:gap-12 lg:gap-20')}
      >
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Inside Varna"
              title={<span id="screens-heading">See the app in use</span>}
            >
              Explore capture, screening results, and your data controls.
            </SectionHeading>
          </Reveal>
          <div
            className="flex flex-wrap gap-2 md:flex-col"
            role="tablist"
            aria-label="Explore Varna screens"
            onKeyDown={onKeyDown}
          >
            {screens.map((item, index) => (
              <button
                className="min-h-11 rounded-xl border border-transparent px-3 py-2 text-left text-sm/5 font-semibold transition-colors duration-300 ease-varna hover:bg-white/64 aria-selected:border-line-mint aria-selected:bg-white md:px-4 md:py-4 md:text-base/6"
                key={item.id}
                id={'screen-tab-' + item.id}
                type="button"
                role="tab"
                aria-selected={selected === index}
                aria-controls="screen-panel"
                tabIndex={selected === index ? 0 : -1}
                onClick={() => setSelected(index)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <p className={cx(ui.caption, 'mt-4 hidden text-muted md:block')}>
            Screens show a development build. Features and wording may change before release.
          </p>
        </div>
        <div
          id="screen-panel"
          role="tabpanel"
          aria-labelledby={'screen-tab-' + screen.id}
          tabIndex={0}
        >
          <div className="mx-auto mb-4 flex max-w-80 items-center justify-between gap-4">
            <span className={cx(ui.caption, 'text-muted')}>
              Screen {selected + 1} of {screens.length}
            </span>
            <div className="flex gap-2">
              <button
                className={ui.iconButton}
                type="button"
                aria-label="Previous app screen"
                onClick={() => changeScreen(-1)}
              >
                <CaretLeft size={20} aria-hidden="true" />
              </button>
              <button
                className={ui.iconButton}
                type="button"
                aria-label="Next app screen"
                onClick={() => changeScreen(1)}
              >
                <CaretRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
          {screen.availability && (
            <aside
              aria-label="Care feature availability"
              role="note"
              className="mb-5 rounded-xl border border-line-mint bg-white p-4 text-sm/5"
            >
              <dl className="grid gap-4">
                <div>
                  <dt className="font-semibold text-teal">Available now · External search</dt>
                  <dd className="mt-1 text-muted">{screen.availability.current}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Planned · Not available yet</dt>
                  <dd className="mt-1 text-muted">{screen.availability.planned}</dd>
                </div>
              </dl>
            </aside>
          )}
          <figure className="flex flex-col items-center gap-5">
            <Phone
              className="max-w-60 md:max-w-64"
              key={screen.asset}
              asset={screen.asset}
              alt={'Varna app: ' + screen.title}
            />
            <figcaption className="w-full max-w-100" aria-live="polite" aria-atomic="true">
              <h3 className={ui.titleSmall}>{screen.title}</h3>
              <p className={cx(ui.body, 'mt-2 text-muted')}>{screen.text}</p>
              {screen.id === 'result' && (
                <p
                  role="note"
                  className={cx(
                    ui.caption,
                    'mt-4 flex items-start gap-2 rounded-xl bg-caution-surface p-4 text-caution',
                  )}
                >
                  <Info size={20} aria-hidden="true" />
                  <span>
                    Example model output, not a diagnosis. The percentages shown do not establish
                    clinical accuracy or confirm what a lesion is.
                  </span>
                </p>
              )}
              <p className={cx(ui.caption, 'mt-3 text-muted')}>
                Development build · Screening is not a diagnosis.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
