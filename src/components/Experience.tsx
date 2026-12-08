import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="reveal">
      <div className="container">
        <div className="section-head">
          <div className="kicker"><span className="num">01</span><span> · </span>Experience</div>
          <h2>Where I’ve shipped</h2>
          <p>Research and industry experience, end to end.</p>
        </div>

        <div className="experience-list">
          {PORTFOLIO_DATA.experience.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              className="experience-row card"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.18 }}
            >
              <span className="experience-number">{String(index + 1).padStart(2, '0')}</span>
              <div className="experience-title">
                <h3>{item.company}</h3>
                <p>{item.role}</p>
              </div>
              <span className="experience-duration">{item.duration}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
