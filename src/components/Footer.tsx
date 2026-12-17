import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data';

function useLocalTime() {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',
    }).format(new Date());
  const [time, setTime] = useState(format);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}

export default function Footer() {
  const { name, location } = PORTFOLIO_DATA.profile;
  const time = useLocalTime();
  const shortcut = navigator.userAgent.includes('Mac') ? '⌘' : 'Ctrl';

  return (
    <footer>
      <div className="footer-ghost" aria-hidden="true">{name.toLowerCase()}</div>
      <div className="container footer-inner">
        <a className="footer-name" href="#home">© {new Date().getFullYear()} {name}</a>
        <nav className="footer-links" aria-label="Footer links">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
          <a href="https://github.com/Devsharma08" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/dev-sharma-708074321" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
        <p className="footer-meta">
          <span>{location} · {time} IST</span>
          <span className="footer-key">Press <kbd>{shortcut} K</kbd> to explore</span>
        </p>
        <a className="footer-top-link" href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
