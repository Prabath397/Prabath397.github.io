import { achievements, keyAchievement } from '../../data/portfolio';

export function Achievements() {
  return (
    <section className="section section-ink" id="achievements">
      <div className="section-shell section-heading">
        <p className="eyebrow">Achievements</p>
        <h2>Milestones from innovation, teamwork, and learning.</h2>
      </div>

      <div className="section-shell">
        <article className="achievement-feature">
          <div className="achievement-rank" aria-label="Third place">
            3rd
            <span>Place · 44 teams</span>
          </div>
          <div>
            <span className="achievement-date">Key Achievement · {keyAchievement.period}</span>
            <h3>{keyAchievement.title}</h3>
            <p>{keyAchievement.summary}</p>
            <p>{keyAchievement.details}</p>
          </div>
        </article>

        <div className="achievement-grid" aria-label="Other achievements">
          {achievements.map((achievement) => (
            <article className="achievement-card focus-card" key={achievement.title}>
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
