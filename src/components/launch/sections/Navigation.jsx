import { ui, cx } from '../../../styles/ui.js';
import { useEffect, useState } from 'react';
import { ShieldCheck, List, Play } from '@phosphor-icons/react';
import { navigation } from '../../../data/site.js';
import { Brand } from '../Primitives.jsx';

export default function Navigation({ onOpen, menuOpen }) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        setActive(navigation.find(([, hash]) => visible.get(hash.slice(1)))?.[1] || '');
      },
      { rootMargin: '-15% 0px -55% 0px' },
    );
    navigation.forEach(([, hash]) => {
      const section = document.querySelector(hash);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <aside className="flex items-center justify-center gap-2 bg-soft px-4 py-2 text-center text-xs/4 text-muted max-xs:[&_p]:max-w-70 max-xs:[&_span]:block">
        <ShieldCheck size={14} aria-hidden="true" />
        <p>
          A screening aid for awareness. <span>Always seek a professional diagnosis.</span>
        </p>
      </aside>
      <header className="sticky top-2 z-30 mt-2 px-4 md:top-4 md:mt-4 md:px-8">
        <nav
          className="mx-auto flex w-full max-w-page items-center justify-between gap-3 rounded-full border border-line/70 bg-white/93 px-3 py-2 shadow-navigation backdrop-blur-lg md:gap-6 md:px-4"
          aria-label="Main navigation"
        >
          <Brand />
          <div className="hidden items-center gap-6 lg:flex">
            {navigation.map(([label, hash]) => (
              <a
                className={cx(
                  ui.textLink,
                  'text-sm/5 text-muted aria-[current=location]:text-teal aria-[current=location]:underline aria-[current=location]:underline-offset-8',
                )}
                key={hash}
                href={hash}
                aria-current={active === hash ? 'location' : undefined}
              >
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3 lg:gap-6">
            <button
              className={cx(ui.button, ui.compact, 'max-xs:hidden')}
              onClick={() => onOpen('demo')}
              type="button"
            >
              <Play size={14} weight="fill" aria-hidden="true" />
              Watch demo
            </button>
            <button
              className={cx('lg:hidden', ui.iconButton)}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? 'site-dialog' : undefined}
              onClick={() => onOpen('menu')}
            >
              <List size={22} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
