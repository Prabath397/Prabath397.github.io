import { useEffect, useState } from 'react';
import { achievements, keyAchievement } from '../../data/portfolio';

const awardPhotos = [
  {
    src: '/images/advantis-aida-x-award-main.jpeg',
    alt: 'Advantis AIDA X award ceremony team photo',
    label: 'Main photo',
  },
  {
    src: '/images/advantis-aida-x-award-2nd.jpeg',
    alt: 'Advantis AIDA X second award photo',
    label: 'Second photo',
  },
  {
    src: '/images/advantis-aida-x-award-3rd.jpeg',
    alt: 'Advantis AIDA X third award photo',
    label: 'Third photo',
  },
  {
    src: '/images/advantis-aida-x-award-4th.jpeg',
    alt: 'Advantis AIDA X fourth award photo',
    label: 'Fourth photo',
  },
];

export function Achievements() {
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % awardPhotos.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  const photo = awardPhotos[activePhoto];

  return (
    <section className="section section-ink" id="achievements">
      <div className="section-shell section-heading" data-reveal>
        <p className="eyebrow">Achievements</p>
        <h2>Milestones from innovation, teamwork, and learning.</h2>
      </div>

      <div className="section-shell">
        <article className="achievement-feature" data-reveal>
          <div className="achievement-photo-wrap">
            <img
              key={photo.src}
              className="achievement-photo"
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
            />
            <div className="achievement-rank" aria-label="Third place among 44 teams">
              3rd
              <span>Place · 44 teams</span>
            </div>
            <div className="achievement-carousel-controls" aria-label="Award photo selection">
              {awardPhotos.map((awardPhoto, index) => (
                <button
                  key={awardPhoto.src}
                  type="button"
                  className={index === activePhoto ? 'is-active' : ''}
                  aria-label={`Show ${awardPhoto.label.toLowerCase()}`}
                  aria-pressed={index === activePhoto}
                  onClick={() => setActivePhoto(index)}
                />
              ))}
            </div>
          </div>
          <div className="achievement-copy">
            <span className="achievement-date">Key Achievement · {keyAchievement.period}</span>
            <h3>{keyAchievement.title}</h3>
            <p>{keyAchievement.summary}</p>
            <p>{keyAchievement.details}</p>
          </div>
        </article>

        <div className="achievement-grid" aria-label="Other achievements">
          {achievements.map((achievement, idx) => (
            <article
              className="achievement-card focus-card"
              key={achievement.title}
              data-reveal
              style={{ '--reveal-delay': `${idx * 70}ms` }}
            >
              <i className={achievement.icon} aria-hidden="true" />
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
              <span>{achievement.period}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
