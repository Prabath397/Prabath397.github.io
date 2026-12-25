import { projects, contact } from '../../data/portfolio';

export function Work() {
  return (
    <section className="section section-ink project-showcase" id="work">
      <div className="project-stars project-stars-far" aria-hidden="true" />
      <div className="project-stars project-stars-near" aria-hidden="true" />
      <div className="project-nebula" aria-hidden="true" />

      <div className="project-content">
        <div className="section-shell project-heading">
          <div>
            <p className="eyebrow">Projects &amp; Open Source</p>
            <h2>Built to make everyday workflows work better.</h2>
            <p>
              A collection of academic, hackathon, and self-directed builds—from full-stack
              platforms to mobile apps and practical automation.
            </p>
          </div>
          <a className="project-github-link" href={contact.github} target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github" aria-hidden="true" />
            Explore GitHub
            <i className="fas fa-arrow-up-right-from-square" aria-hidden="true" />
          </a>
        </div>

        <div className="section-shell project-grid" aria-label="Projects">
          {projects.map((project, idx) => (
            <article className={`work-card project-card project-card-${(idx % 5) + 1}`} key={project.github}>
              <div className="project-card-topline">
                <span>{project.category}</span>
                <span className="project-number">{String(idx + 1).padStart(2, '0')}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tech-list" aria-label="Technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <a className="project-source-link" href={project.github} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github" aria-hidden="true" />
                View source
                <i className="fas fa-arrow-up-right-from-square" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
