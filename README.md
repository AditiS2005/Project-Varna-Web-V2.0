# Project Varna website

A single page launch website for Project Varna, an offline Android skin lesion screening aid. Rebuilt with a light canvas, teal accents, cinematic product screens, and dark privacy and engineering sections.

The current release is a prelaunch showcase: **Watch demo** is the primary action, the APK is coming soon, and the unavailable public source link is hidden.

## Development

```bash
npm install
npm run dev
npm run lint
npm test
npm run format:check
npm run build
npm run preview
```

React 19, Vite, Tailwind CSS v4, Framer Motion, Phosphor Icons, and Lenis. Run `npm run format` to apply the shared Prettier conventions.

## Content and configuration

- `src/data/site.js`: product facts, media references, screens, FAQ, team, policies, source visibility, and release availability.
- `src/data/engineering.js`: pipeline stages and grouped technologies for Under the hood.
- `src/data/responsiveImages.js`: generated responsive image manifest; regenerate after replacing screenshots.
- `src/components/launch/LaunchPage.jsx`: page order and section composition.
- `src/components/launch/sections/`: one component per section, styled directly with Tailwind utilities. Edit section-specific markup and layout here.
- `src/components/launch/Primitives.jsx`: buttons, phone frames, image loading/error states, and reveals.
- `src/components/launch/DialogShell.jsx`: eagerly mounted native modal, title, focus containment, and exit controls.
- `src/components/launch/SiteDialog.jsx`: lazy video, legal, and navigation contents inside that shell.
- `src/components/SmoothScrolling.jsx`: Lenis lifecycle, same-page navigation, dialog pause, and reduced-motion behavior.
- `src/hooks/` and `src/lib/`: shared tab behavior, reactive motion preference, and small navigation/dialog helpers.
- `src/index.css`: Tailwind entry point, explicit application source scanning, and document accessibility defaults.
- `src/styles/theme.css`: the shared Tailwind v4 design tokens: colors, fonts, type sizes, spacing, content widths, radii, shadows, and motion.
- `src/styles/ui.js`: reusable utility compositions for app typography, buttons, page containers, and links. `cx()` joins optional class strings.
- `CONTENT.md`: approved content and constraints.

To enable the APK action, populate `site.release.url`, `version`, and `size`, then set `available` to `true`. The URL must use HTTPS. Source links require an HTTPS `site.source.url` and `available: true` after signed-out access has been verified. Rebuild after changing configuration so metadata and FAQ schema stay synchronized.

## Styling with Tailwind

The site uses Tailwind utilities throughout; the 16 component stylesheets and five former global stylesheets have been removed. The only authored CSS files are the Tailwind entry point, theme tokens, and font declarations. Lenis supplies its own necessary library stylesheet.

Change shared values in `src/styles/theme.css`. For example, `--color-teal` powers `text-teal`, `bg-teal`, and `border-teal`; `--container-page` powers `max-w-page`; `--shadow-phone` powers `shadow-phone`. Use the standard spacing utilities for local layout and named theme tokens for shared design decisions.

Use the existing compositions in `ui.js` for typography and controls:

```jsx
<section className={cx(ui.section, 'bg-soft')}>
  <div className={ui.container}>
    <h2 className={ui.heading2}>A section heading</h2>
    <p className={cx(ui.body, 'mt-6 text-muted')}>Section content.</p>
  </div>
</section>
```

Keep complete class names in source. Use conditional strings or accessibility state variants such as `aria-selected:bg-night`; do not construct utility names with string interpolation. `cx()` only joins strings, so choose mutually exclusive variants rather than appending conflicting classes. Dark sections apply `ui.dark` and `data-theme="dark"`, which scope the same semantic color tokens to their inverse palette. JavaScript behavior targets IDs and data attributes, independently of styling classes.

Only application JSX and shared utility compositions are scanned, so examples in documentation cannot add unused styles to the production bundle. Do not add section stylesheets or duplicate shared values as arbitrary colors. Use `motion-safe:` for interactive movement; the document defaults disable transitions and animations for reduced-motion users.

## Typography

The website uses the main Varna app's four font faces: Plus Jakarta Sans Regular/SemiBold for body and interface text, Cormorant Garamond Bold Italic for display headings and main calls to action, and Cormorant Garamond Medium for the wordmark. Mobile type sizes follow the app's hero and title scale; desktop display sizes expand for the wider layout. Supporting section headings use Cormorant Medium, while the hero, record tagline, privacy heading, and final action retain the italic display style.

The original app font files were converted losslessly to WOFF2 and are served from `public/fonts/`, with their OFL licenses. `src/styles/fonts.css` declares the faces, and the two critical faces are preloaded in `index.html`. Fonts do not make Google Fonts requests. When replacing a face, update its declaration and preload together.

## Asset and launch update checklist

Original files in `public/assets/` have not been edited. Replace a file in place or change its mapping in `site.assets`.

Run `npm run optimize:images` after replacing screenshot PNGs. It requires Python 3 and Pillow with WebP support. The script writes 320, 640, and 960px WebP variants into `public/generated/screens/`, and refreshes `src/data/responsiveImages.js`. Encoding settings and source bytes are included in each filename's hash; old generated WebP files are removed from that owned output folder after regeneration. Original images are never modified. Commit the generated files and manifest, then rebuild. Normal builds do not require Pillow.

`AssetImage` serves WebP sources with `srcset` and `sizes`, retaining the original PNG as a fallback. Existing lazy/eager loading, error states, and reserved dimensions remain. The content-hashed generated URLs can be cached immutably; original replaceable asset URLs still revalidate.

The walkthrough recording, video component, playback controls, poster, and demo wording are unchanged. Its existing contents now load inside an immediately available modal shell.

| Item | Current asset or setting | Update needed |
| --- | --- | --- |
| Hero and capture preview | `appScreenshots/ScanSkinScreen.png` | Replace with a clean screenshot of the final build, preserving the portrait ratio or updating image dimensions. |
| Result preview | `appScreenshots/ScanResult.png` | Capture the final result UI; confirm example scores and labels match its explanations. |
| Quality check preview | `appScreenshots/GatekeeperRejection.png` | Capture final rejection copy and appearance. |
| Care and profile previews | `FindDermatsNearMe.png`, `ProfileScreen.png` | Refresh after the app UI is finalized. |
| Dashboard and history | `MainScreen.png`, `ScanHistory.png` | Currently not featured. Resolve risk labels against the category explanation before adding them. |
| Walkthrough | `Video/ProjectVarnaRecording.mp4` | Replace with a current recording. The current recording is silent; add real captions if speech is introduced. |
| Branding | Existing logo, app icon, and favicon | Replace only when new approved branding is ready. |
| Social sharing | `logo/Banner.png` | Replace with a product-focused social image. |
| Public domain | `site.domain` | Set the final HTTPS origin to enable canonical and absolute social image URLs. |
| Android release | `site.release` | Set the real URL, version, and file size; verify installation before enabling. Add a QR code only after the final release URL exists. |
| Source access | `site.source` | Restore or correct the repository URL and verify access while signed out before enabling. |
| Model evidence | No performance or accuracy numbers shown | Add verified evaluation methods, limitations, and device benchmarks when available. |

## Accessibility and behavior

Dialogs use native `showModal()` for top-layer background inertness. The modal shell, title, Close button, and Escape handler mount before lazy contents load, so slow or failed downloads remain cancellable. Legal and navigation dialogs additionally wrap keyboard focus. Closing restores the original scroll style and trigger focus. The menu logo closes the modal before navigating home. Video keeps the native player's keyboard controls.

The gallery and engineering pipeline support arrow keys, Home, and End. The website includes a skip link, visible focus states, explicit image descriptions, and reserved media dimensions.

Lenis smooths wheel input and pointer-activated same-page links while retaining native touch scrolling. The controller pauses for dialogs; dialog contents scroll natively. Anchor navigation accounts for the fixed header, preserves URL fragments, and moves focus to the destination. Keyboard links scroll immediately so the next Tab continues inside that section. A temporary `tabindex="-1"` is removed on blur; authored tabindex values are preserved.

`useMotionPreference()` subscribes to preference changes through `useSyncExternalStore`. Enabling reduced motion removes Lenis and settles reveals immediately without remounting content or reloading the page. Anchor focus behavior remains available through native scrolling. Keep native CSS smooth scrolling disabled so the two systems do not compete.

The body has no fixed minimum width, including when a desktop scrollbar reduces the available width below 320px. Selection uses a dedicated dark-ink token on the pale mint background, independently of dark-section text overrides.

## Deployment

The existing Vercel platform is retained. The build emits `dist/index.html` and a branded, non-indexed `dist/404.html`. Unknown pages and missing assets receive HTTP 404 in the local preview; the blanket SPA rewrite has been removed from Vercel configuration. Hash links keep navigation within the single page.

Media under `/assets/` uses revalidation so unchanged filenames can be replaced. Content-hashed image derivatives under `/generated/screens/` use a year of immutable caching. FAQ schema and page metadata are generated during build from the shared configuration.

## Medical notice

Varna is a screening aid, not a diagnosis. It cannot confirm or rule out skin cancer. Only a dermatologist can evaluate skin conditions.

## UX review implementation

The page keeps all 12 sections. The hero puts guided capture beside the introduction on desktop; benefits group related capabilities into four items. Shorter headings and supporting copy distinguish the purpose of each section. The gallery exposes all five selectors on mobile, keeps the selected explanation visible, provides previous/next controls, and explains the example result's percentages. The care preview labels Google Maps search as available and direct booking/provider integrations as Stage II plans before showing the development screenshot.

All eight categories remain inside a native details disclosure. Neutral tier styling removes approval cues from risk labels. Under the hood retains all five interactive stages with a compact mobile stepper; the technology stack opens in a separate details disclosure. Privacy distinguishes local functions from optional online services.

`getReleaseStatus()` derives the visible development/release label from the same validated configuration as the download action. Free-forever messaging remains independent of release availability. Team roles are not invented.

## Validation

`npm test` runs nine Node regressions for release/source availability, release status, dialog lifecycle, tab navigation, and anchor filtering, followed by seven React component regressions in Vitest/jsdom. The component tests cover pending-dialog cancellation, menu logo navigation, keyboard continuation within destination sections, authored focus attributes, and live motion preference changes. Lenis and missing native dialog methods are simulated; layout, native modal behavior, and Framer Motion are checked in the browser. Run formatting, lint, tests, and the production build before shipping.

The original UX pass checked gallery and pipeline states, keyboard tab groups, disclosures, FAQ expansion, legal focus wrapping, and demo playback. The follow-up fixes were checked at 320, 360, 390, 768, 1024, and 1440px with no document overflow, including the scrollbar-reduced 305px layout. Additional checks cover section-link focus and subsequent Tab, menu logo closure, cancellation while the lazy module is pending under throttled networking, menu-to-demo focus restoration, live reduced motion without reload, stable selection colors, and explicit care availability labels.

During the original UX pass, the 390px default page height fell from 13,950px to 9,655px (about 31%), with all 12 sections retained and both detail disclosures closed. The mobile engineering section fell from 2,152px to 1,042px. On desktop, the hero image began around 224px down instead of 650px. The five featured screenshots total 85,418 bytes at the 320px WebP size versus 1,505,102 bytes for their original PNGs (94% smaller); larger variants are selected for higher pixel densities. These are layout and asset-size measurements, not a measured page-load speedup.
