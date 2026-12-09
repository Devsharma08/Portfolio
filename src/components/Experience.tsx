import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data';
import SectionTitle from './SectionTitle';

export default function Experience() {
  return (
    <section id="experience" className="viewport-section" aria-labelledby="section-title-experience">
      <SectionTitle
        id="experience"
        number="01"
        label="Experience"
        title="Where I’ve shipped"
        description="Research and industry experience, end to end."
      />
      <div className="section-screen section-body-screen">
        <div className="container">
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
      </div>
    </section>
  );
}
