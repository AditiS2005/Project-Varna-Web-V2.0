import { ui, cx } from '../../../styles/ui.js';
import { useEffect, useRef } from 'react';
import { useMotionPreference } from '../../../hooks/useMotionPreference.js';

export default function Tagline() {
  const ref = useRef(null);
  const reduce = useMotionPreference();
  useEffect(() => {
    if (reduce || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          entry.target.setAttribute(
            'data-visible',
            String(entry.isIntersecting || entry.boundingClientRect.top < 0),
          ),
        ),
      { rootMargin: '0px 0px -20% 0px' },
    );
    ref.current.querySelectorAll('[data-reveal-word]').forEach((word) => observer.observe(word));
    return () => observer.disconnect();
  }, [reduce]);
  return (
    <section
      className={cx('py-12 text-center md:py-16', ui.container)}
      aria-label="A record for your next conversation"
    >
      <p className={cx(ui.eyebrow, 'mb-4')}>From a record to a conversation</p>
      <h2 className={cx(ui.heading2, 'mx-auto max-w-heading')} ref={ref}>
        {['A record to come back to.', 'A conversation to take forward.'].map((line, row) => (
          <span className="block" key={line}>
            {line.split(' ').map((word, index) => (
              <span
                data-reveal-word
                data-visible={reduce ? 'true' : undefined}
                className="text-muted-reveal transition-colors duration-500 ease-varna data-[visible=true]:text-ink motion-reduce:text-ink"
                key={word + index}
                style={{ transitionDelay: index * 45 + row * 40 + 'ms' }}
              >
                {word}{' '}
              </span>
            ))}
          </span>
        ))}
      </h2>
    </section>
  );
}
