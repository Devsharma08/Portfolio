import { m } from 'framer-motion';
import { HERO, PORTFOLIO_DATA } from '../data';

const BOOKING_URL = 'https://cal.com/dev-sharma-cal';

const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const FOCUS = ['Backend systems', 'Applied AI', 'Automation'];

export default function Hero() {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="hero-title"
    >
      <div className="container hc">
        <m.ul className="hc-tags" aria-label="Focus areas" variants={heroContainer} initial="hidden" animate="show">
          {FOCUS.map((tag) => <m.li key={tag} variants={heroItem}>{tag}</m.li>)}
        </m.ul>

        <h1 className="hc-title" id="hero-title">
          <m.span className="hc-line hc-muted" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            I’m {profile.name},
          </m.span>
          <m.span className="hc-line" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
            Full-stack engineer.
          </m.span>
        </h1>

        <m.p className="hc-summary" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}>
          {HERO.summary}
        </m.p>

        <m.div className="hc-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}>
          <a href="#work" className="btn hc-primary">See the work</a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn hc-ghost">Book a call</a>
        </m.div>
      </div>
    </section>
  );
}
