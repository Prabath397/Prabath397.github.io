import { projects, contact } from '../../data/portfolio';

const projectBackgrounds = [
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1100&q=75',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=75',
  'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1100&q=75',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1100&q=75',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1100&q=75',
];

export function Work() {
  return (
    <section className="section section-ink project-showcase" id="work">
      <div className="project-content">
        <div className="section-shell project-heading" data-reveal>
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
            <article
              className="work-card project-card"
              key={project.github}
              data-reveal
              style={{ '--reveal-delay': `${(idx % 4) * 65}ms` }}
            >
              <img
                className="project-card-image"
                src={project.backgroundImage || projectBackgrounds[idx % projectBackgrounds.length]}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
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
              <div className="project-links">
                <a className="project-source-link" href={project.github} target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github" aria-hidden="true" />
                  View source
                  <i className="fas fa-arrow-up-right-from-square" aria-hidden="true" />
                </a>
                {project.demo && (
                  <a className="project-demo-link" href={project.demo} target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-arrow-up-right-from-square" aria-hidden="true" />
                    Live demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
