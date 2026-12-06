import { ui, cx } from '../../styles/ui.js';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useMotionPreference } from '../../hooks/useMotionPreference.js';
import { Play, GithubLogo } from '@phosphor-icons/react';
import { site, sourceAvailable } from '../../data/site';
import { responsiveImages } from '../../data/responsiveImages.js';

export function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useMotionPreference();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      animate={reduce ? { opacity: 1, y: 0 } : undefined}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: reduce ? 0 : 0.7,
        delay: reduce ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = 'left',
  spacing = 'mb-6 md:mb-8',
  editorial = false,
}) {
  return (
    <div className={cx('max-w-heading', spacing, align === 'center' && 'mx-auto text-center')}>
      <p className={cx(ui.eyebrow, 'mb-3')}>{eyebrow}</p>
      <h2 className={editorial ? ui.heading2 : ui.sectionTitle}>{title}</h2>
      {children && (
        <p className={cx(ui.body, 'mt-4 max-w-copy text-muted', align === 'center' && 'mx-auto')}>
          {children}
        </p>
      )}
    </div>
  );
}

export function DemoButton({ onClick, className = '', children = 'Watch demo' }) {
  return (
    <button type="button" className={cx(ui.button, ui.primary, className)} onClick={onClick}>
      <Play size={16} weight="fill" aria-hidden="true" />
      {children}
    </button>
  );
}

export function SourceLink({ className }) {
  if (!sourceAvailable()) return null;
  return (
    <a
      className={cx(ui.button, ui.secondary, className)}
      href={site.source.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <GithubLogo size={18} aria-hidden="true" />
      View source on GitHub
    </a>
  );
}

export function AssetImage({
  asset,
  alt,
  eager = false,
  sizes = '(min-width: 768px) 256px, 240px',
}) {
  const [status, setStatus] = useState('loading');
  const variants = responsiveImages[site.assets[asset]];
  return (
    <div className="relative aspect-phone size-full" data-status={status}>
      {status === 'loading' && (
        <span className="absolute inset-0 z-0 bg-skeleton" aria-hidden="true" />
      )}
      {status === 'error' ? (
        <p className="p-6 text-sm/5 text-ink" role="status">
          This screen could not load. Please refresh to try again.
        </p>
      ) : (
        <picture>
          {variants && (
            <source
              type="image/webp"
              sizes={sizes}
              srcSet={variants.map(({ src, width }) => `${src} ${width}w`).join(', ')}
            />
          )}
          <img
            className="relative size-full object-cover"
            src={site.assets[asset]}
            alt={alt}
            width="1272"
            height="2772"
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : 'auto'}
            decoding="async"
            onLoad={() => setStatus('ready')}
            onError={() => setStatus('error')}
          />
        </picture>
      )}
    </div>
  );
}

export function Phone({
  asset = 'capture',
  alt = 'Varna guided skin lesion capture screen',
  className = '',
  elevated = false,
  eager = false,
  sizes,
}) {
  return (
    <div
      className={cx(
        'w-full rounded-device border-2 border-night-line bg-night p-2',
        elevated ? 'shadow-phone-hero' : 'shadow-phone',
        className,
      )}
    >
      <div className="relative aspect-phone overflow-hidden rounded-3xl bg-white">
        <AssetImage key={asset} asset={asset} alt={alt} eager={eager} sizes={sizes} />
      </div>
    </div>
  );
}

export function Brand({ light = false, onClick }) {
  return (
    <a
      href="/#hero"
      onClick={onClick}
      className={cx(
        'inline-flex items-center gap-2 font-display text-2xl/8 font-medium not-italic md:text-3xl/9',
        light && 'text-white',
      )}
      aria-label="Project Varna home"
    >
      <img className="size-8 object-contain" src={site.assets.logo} alt="" width="32" height="32" />
      <span>
        varna<span className="text-teal">.</span>
      </span>
    </a>
  );
}
