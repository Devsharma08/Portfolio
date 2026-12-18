import { ArrowUpRight, Award, CalendarDays, Github, Globe, Linkedin } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import CopyEmailButton from './CopyEmailButton';
import ScrollSection from './ScrollSection';

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  Website: Globe,
  LinkedIn: Linkedin,
  GitHub: Github,
  LeetCode: Award,
};

export default function Contact() {
  const { socials } = PORTFOLIO_DATA;
  const email = socials.find((social) => social.id === 'email');
  const contactLinks = ['github', 'linkedin', 'leetcode', 'website']
    .map((id) => socials.find((social) => social.id === id))
    .filter((social): social is NonNullable<typeof social> => social !== undefined);

  return (
    <ScrollSection
      id="contact"
      number="05"
      label="Contact"
      title={<>Let’s build something <em>useful</em>.</>}
    >
      <div className="ct">
        <p className="ct-lede">
          Backend architecture, LLM pipelines or automation that has to be reliable.
          Send a clear problem and I’ll reply with questions, a plan or a quick spike.
        </p>

        {email && (
          <a className="ct-email" href={email.href}>
            {email.value}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}

        <div className="ct-actions">
          <a className="btn btn-primary" href="https://cal.com/dev-sharma-cal" target="_blank" rel="noopener noreferrer">
            <CalendarDays size={15} aria-hidden="true" /> Book a call
          </a>
          {email && <CopyEmailButton email={email.value} />}
        </div>

        <ul className="ct-links" aria-label="Profiles">
          {contactLinks.map((social) => {
            const Icon = SOCIAL_ICONS[social.label];
            if (!Icon) return null;
            return (
              <li key={social.id}>
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  <Icon size={16} aria-hidden="true" />
                  {social.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </ScrollSection>
  );
}
