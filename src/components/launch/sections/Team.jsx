import { ui, cx } from '../../../styles/ui.js';
import { GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import { team } from '../../../data/site.js';
import { Reveal, SectionHeading } from '../Primitives.jsx';

export default function Team() {
  return (
    <section id="team" className={cx(ui.section, ui.container)} aria-labelledby="team-heading">
      <Reveal className="md:flex md:items-center md:justify-between md:gap-8">
        <SectionHeading
          eyebrow="Project team"
          title={<span id="team-heading">Meet the people behind Varna.</span>}
        >
          A final year Bachelor of Engineering project at R. H. Sapat COE, Nashik.
        </SectionHeading>
        <span
          className={cx(
            'mb-8 inline-block rounded-full border border-line px-4 py-2 text-center text-muted md:mb-0',
            ui.caption,
          )}
        >
          Academic capstone project
        </span>
      </Reveal>
      <div className="grid gap-x-4 gap-y-6 xs:grid-cols-2 md:gap-x-6 lg:grid-cols-4">
        {team.map((person) => (
          <Reveal
            className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-t border-line pt-6 xs:block"
            key={person.name}
          >
            <span
              className={cx(
                'row-span-2 flex size-12 items-center justify-center rounded-full bg-mint text-teal xs:mb-6',
                ui.title,
              )}
              aria-hidden="true"
            >
              {person.name
                .split(' ')
                .map((word) => word[0])
                .join('')}
            </span>
            <h3 className={ui.titleSmall}>{person.name}</h3>
            <div className="flex flex-wrap gap-4 xs:mt-4">
              <a
                className={cx(ui.textLink, 'flex items-center gap-1 text-xs/4 text-muted')}
                href={person.github}
                aria-label={person.name + ' GitHub profile'}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubLogo size={18} aria-hidden="true" />
                GitHub
              </a>
              {person.linkedin && (
                <a
                  className={cx(ui.textLink, 'flex items-center gap-1 text-xs/4 text-muted')}
                  href={person.linkedin}
                  aria-label={person.name + ' LinkedIn profile'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedinLogo size={18} aria-hidden="true" />
                  LinkedIn
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
