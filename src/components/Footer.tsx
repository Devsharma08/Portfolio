import { PORTFOLIO_DATA } from '../data';

export default function Footer() {
  const { name } = PORTFOLIO_DATA.profile;

  return (
    <footer>
      <div className="container footer-inner">
        <strong>{name}</strong>
        <span>Built with React, Vite &amp; Framer Motion</span>
        <span>© {new Date().getFullYear()} {name}</span>
      </div>
    </footer>
  );
}
