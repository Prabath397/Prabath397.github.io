import { achievements, keyAchievement } from '../../data/portfolio';

export function Achievements() {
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
              className="achievement-photo"
              src="/images/advantis-aida-x-award.jpg"
              alt="Prabath and his teammates at the Advantis AIDA X awards, where their team placed third"
              loading="lazy"
            />
            <div className="achievement-rank" aria-label="Third place among 44 teams">
              3rd
              <span>Place · 44 teams</span>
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
