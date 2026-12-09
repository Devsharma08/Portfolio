import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data';
import SectionTitle from './SectionTitle';

export default function Education() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="viewport-section" aria-labelledby="section-title-education">
      <SectionTitle
        id="education"
        number="05"
        label="Education"
        title="Still learning"
        description="Building a strong foundation, one milestone at a time."
      />
      <div className="section-screen section-body-screen">
        <div className="container">
          <div className="education-grid">
            {education.map((item, index) => {
              const Icon = index === 0 ? GraduationCap : BookOpen;
              return (
                <article className="education-card card" key={item.level}>
                  <div className="education-card-top">
                    <span className="education-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="education-icon"><Icon size={20} aria-hidden="true" /></span>
                  </div>
                  <div className="education-copy">
                    <span className="education-level">{item.level}</span>
                    <h3>{item.school}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <div className="education-highlight">
                    <Award size={15} aria-hidden="true" />
                    <span>{item.score}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
