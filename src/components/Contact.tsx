import {
  ArrowUpRight,
  Clock3,
  Code2,
  FileText,
  Globe,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  Website: Globe,
  LinkedIn: Linkedin,
  GitHub: Github,
  LeetCode: Code2,
  Resume: FileText,
};

export default function Contact() {
  const { socials, profile } = PORTFOLIO_DATA;
  const email = socials.find((social) => social.label === 'Email');
  const contactLinks = socials.filter((social) => social.label !== 'Email');

  return (
    <section id="contact" className="reveal reveal-delay-2">
      <div className="container">
        <div className="section-head">
          <div className="kicker"><span className="num">06</span><span> · </span>Contact</div>
          <h2>Have something worth building?</h2>
          <p>Good ideas start with a conversation. Tell me what you&rsquo;re working on.</p>
        </div>

        <div className="contact-panel">
          <div className="contact-panel-copy">
            <div className={`contact-availability${profile.available ? ' available' : ''}`}>
              <span className="contact-availability-dot" aria-hidden="true" />
              {profile.status}
            </div>
            <h3>Let&rsquo;s make something meaningful.</h3>
            <p>I&rsquo;m open to new opportunities and interesting problems — products, platforms, or the tooling in between.</p>

            {email && (
              <a className="contact-email-cta" href={email.href}>
                <span className="contact-email-icon"><Mail size={19} aria-hidden="true" /></span>
                <span className="contact-email-label">
                  <small>Drop me a line</small>
                  <strong>{email.value}</strong>
                </span>
                <ArrowUpRight size={19} className="contact-email-arrow" aria-hidden="true" />
              </a>
            )}

            <div className="contact-facts">
              <span><MapPin size={15} aria-hidden="true" />{profile.location}</span>
              <span><Clock3 size={15} aria-hidden="true" />{profile.timezone}</span>
              <span>Replies in {profile.responseTime}</span>
            </div>
          </div>

          <aside className="contact-connect">
            <span className="contact-connect-kicker">Around the web</span>
            <h3>Find me elsewhere</h3>
            <p>Choose your favorite way to connect or explore what I&rsquo;m building.</p>
            <div className="contact-socials">
              {contactLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.label];
                if (!Icon) return null;
                const href = social.label === 'Resume' ? '/resume.pdf' : social.href;
                return (
                  <a
                    className="contact-social-link"
                    key={social.label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon size={17} aria-hidden="true" />
                    <span>{social.label === 'Website' ? social.value : social.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
