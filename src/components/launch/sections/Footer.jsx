import { ui, cx } from '../../../styles/ui.js';
import { navigation } from '../../../data/site.js';
import { Brand } from '../Primitives.jsx';

export default function Footer({ onOpen }) {
  return (
    <footer className="bg-soft pt-16 pb-8">
      <div className={ui.container}>
        <div className="flex flex-col items-start justify-between gap-8 pb-8 md:flex-row md:gap-12 md:pb-12">
          <div>
            <Brand />
            <p className={cx(ui.caption, 'mt-4 text-muted')}>
              Offline skin screening mobile app.
              <br />A project for a more informed first step.
            </p>
          </div>
          <nav
            className="flex max-w-120 flex-wrap justify-start gap-x-6 gap-y-4 text-sm/5 md:justify-end md:gap-y-6"
            aria-label="Footer navigation"
          >
            {navigation.map(([label, href]) => (
              <a className={ui.textLink} href={href} key={href}>
                {label}
              </a>
            ))}
            <a className={ui.textLink} href="#download">
              Release status
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-start justify-between gap-6 border-t border-line py-6 md:flex-row md:items-center">
          <span className={cx(ui.caption, 'text-muted')}>
            Project Varna · B.E. capstone project
          </span>
          <div className="flex flex-wrap gap-4 text-xs/4 md:gap-6">
            <button className={ui.textLink} type="button" onClick={() => onOpen('privacy')}>
              Privacy policy
            </button>
            <button className={ui.textLink} type="button" onClick={() => onOpen('terms')}>
              Terms of service
            </button>
            <a
              className={ui.textLink}
              href="https://vedantkulkarni.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Portfolio
            </a>
            <a
              className={ui.textLink}
              href="https://vedant-kulkarni.medium.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Writing
            </a>
          </div>
        </div>
        <p className={cx('max-w-240 border-t border-line pt-6 text-muted', ui.caption)}>
          Varna is a screening aid, not a diagnosis. It cannot confirm or rule out skin cancer. If
          you notice a new, changing, or worrying spot, consult a dermatologist.
        </p>
      </div>
    </footer>
  );
}
