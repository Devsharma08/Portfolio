import {
  ArrowUpRight,
  Award,
  CalendarDays,
  Globe,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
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
  const { socials, profile } = PORTFOLIO_DATA;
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
      <div className="contact-panel">
        <div className="contact-panel-copy">
          <div className={`contact-availability${profile.available ? ' available' : ''}`}>
            <span className="contact-availability-dot" aria-hidden="true" />
            {profile.status}
          </div>
          <h3>Start with a clear problem.</h3>

          {email && (
            <div className="contact-email-card">
              <span className="contact-email-icon"><Mail size={19} aria-hidden="true" /></span>
              <span className="contact-email-label">
                <small>Email</small>
                <strong>{email.value}</strong>
              </span>
            </div>
          )}

          <div className="contact-actions">
            {email && (
              <>
                <CopyEmailButton email={email.value} />
                <a className="btn btn-outline" href={email.href}>Email me <ArrowUpRight size={14} aria-hidden="true" /></a>
              </>
            )}
            <a className="btn btn-primary" href="https://cal.com/dev-sharma-cal" target="_blank" rel="noopener noreferrer">
              <CalendarDays size={15} aria-hidden="true" /> Book a call <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <p className="contact-response-time">Usually replies within 12 hours.</p>

          <div className="contact-facts">
            <span><MapPin size={15} aria-hidden="true" />{profile.location} · {profile.timezone}</span>
          </div>
        </div>

        <aside className="contact-connect">
          <span className="contact-connect-kicker">Around the web</span>
          <h3>Find me elsewhere</h3>
          <div className="contact-socials">
            {contactLinks.map((social) => {
              const Icon = SOCIAL_ICONS[social.label];
              if (!Icon) return null;
              return (
                <a
                  className="contact-social-link"
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{social.label}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </aside>
      </div>
    </ScrollSection>
  );
}
