/** Small reusable utility compositions. Keep complete class names here so
 * Tailwind can detect them; colors, sizing scales, and motion live in theme.css.
 * cx joins optional strings; it deliberately does not resolve conflicting utilities.
 */
export function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

export const ui = {
  container: 'mx-auto w-[calc(100%-2rem)] max-w-page md:w-[calc(100%-4rem)]',
  section: 'py-section-mobile md:py-section',
  dark: 'bg-night text-white [--color-ink:var(--color-white)] [--color-muted:var(--color-muted-inverse)] [--color-line:var(--color-night-line)] [--color-surface:var(--color-night)] [&_:focus-visible]:outline-mint-bright',
  heading1: 'font-display text-hero-mobile font-bold italic md:text-hero',
  heading2: 'font-display text-heading-mobile font-bold italic md:text-heading',
  sectionTitle: 'font-display text-heading-mobile font-medium not-italic md:text-section-title',
  heading3: 'font-display text-hero-mobile font-bold italic',
  title: 'text-title font-semibold',
  cardTitle: 'text-title-sm font-semibold md:text-title',
  titleSmall: 'text-title-sm font-semibold',
  titleBase: 'text-base/6 font-semibold',
  body: 'text-base/6 font-normal',
  caption: 'text-sm/5 font-normal',
  captionSmall: 'text-xs/4 font-semibold',
  eyebrow:
    'text-xs/4 font-semibold tracking-[0.08em] text-teal uppercase in-[[data-theme=dark]]:text-mint-bright',
  button:
    'inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-3 py-2 whitespace-nowrap transition-[translate,scale,background-color,box-shadow] duration-500 ease-varna motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98]',
  primary:
    'min-h-11 bg-ink font-display text-2xl/8 font-bold text-white italic shadow-button hover:bg-teal hover:shadow-button-hover',
  secondary: 'min-h-11 border-line bg-surface text-base/6 font-semibold text-ink',
  compact: 'min-h-10 bg-ink text-sm/5 font-semibold text-white',
  iconButton:
    'inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface transition-[rotate,background-color] duration-500 ease-varna hover:bg-mint motion-safe:hover:rotate-5',
  releaseNote: 'inline-flex items-center justify-center gap-2 text-sm/5 text-muted',
  textLink: 'py-2 transition-colors duration-300 ease-varna hover:text-teal',
  featureIcon: 'inline-flex size-12 items-center justify-center rounded-2xl bg-mint text-teal',
  dialogNotice: 'fixed right-6 bottom-6 z-40 rounded-xl bg-ink px-6 py-4 text-white shadow-notice',
  disclosure: 'group rounded-2xl border border-line',
  disclosureSummary:
    'flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-4 text-base/6 font-semibold marker:content-none [&::-webkit-details-marker]:hidden md:px-6',
};
