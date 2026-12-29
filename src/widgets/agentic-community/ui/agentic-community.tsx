import { useEffect } from 'react';

import { AnimatedBlock, AnimatedDirection, SectionBlock, SectionTitle } from '@/shared/ui';
import Container from '@/shared/ui/layout/container';

const sectionId = 'agentic-ai';

const iconProps = {
  viewBox: '0 0 32 32',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'size-7',
} as const;

const cards = [
  {
    title: 'AI Factory',
    description:
      'At Academy Smart, I built a scheduled Claude Code workflow that takes up to 10 eligible Jira tickets per week from planning through validation and opens pull requests for human review.',
    iconClassName: 'border-violet-400/25 bg-violet-400/10 text-violet-300',
    icon: (
      <svg {...iconProps}>
        <path d="M4 27V15l8-5v6l8-5v7h8v9H4Z" />
        <path d="M9 22h2m4 0h2m4 0h2M25 3v8m-4-4h8" />
      </svg>
    ),
  },
  {
    title: 'Agent Skills Marketplace',
    description:
      'At Lumitech, I built a shared marketplace with about 20 reusable agent skills and automation hooks for a team of seven developers.',
    iconClassName: 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300',
    icon: (
      <svg {...iconProps}>
        <rect x="4" y="5" width="24" height="17" rx="3" />
        <path d="m10 11 3 2.5-3 2.5m7 0h5M8 26h16m-12 4h8" />
      </svg>
    ),
  },
  {
    title: 'Speaking & Community',
    description:
      'I speak at and attend AI and engineering events. I’ve led four internal sessions on agentic AI, emerging technologies, and software architecture across Lumitech and Academy Smart. I also share tools and experiments on Telegram.',
    iconClassName: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
    icon: (
      <svg {...iconProps}>
        <rect x="12" y="3" width="8" height="15" rx="4" />
        <path d="M8 14v1a8 8 0 0 0 16 0v-1M16 23v6m-5 0h10M3 9v6m26-6v6" />
      </svg>
    ),
    link: { label: 'Telegram channel', href: 'https://t.me/voloshyn_aihub' },
  },
];

export function AgenticCommunity() {
  useEffect(() => {
    if (window.location.hash === `#${sectionId}`) {
      document.getElementById(sectionId)?.scrollIntoView();
    }
  }, []);

  return (
    <SectionBlock id={sectionId}>
      <Container className="px-0">
        <AnimatedBlock direction={AnimatedDirection.BOTTOM} delayMs={0}>
          <SectionTitle title="Agentic AI & Community" className="text-violet-400" />
        </AnimatedBlock>
        <AnimatedBlock
          direction={AnimatedDirection.BOTTOM}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {cards.map(({ title, description, icon, iconClassName, link }) => (
            <article key={title} className="rounded-xl border border-zinc-700 bg-card p-6">
              <div className="mb-3 flex items-center gap-3 lg:min-h-16">
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-xl border ${iconClassName}`}
                  aria-hidden="true"
                >
                  {icon}
                </span>
                <h3 className="text-left text-lg font-medium text-neutral-200 md:text-2xl">{title}</h3>
              </div>
              <p className="text-left text-base text-tertiary lg:text-lg">{description}</p>
              {link && (
                <a
                  className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-violet-300 underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
                  href={link.href}
                >
                  {link.label}
                </a>
              )}
            </article>
          ))}
        </AnimatedBlock>
      </Container>
    </SectionBlock>
  );
}
