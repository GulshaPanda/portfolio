import type { Project } from '@/data/projects'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const singleAction = project.actions.length === 1

  return (
    <article className="project-card">
      <div className="project-card__cover">
        <img
          src={project.coverImage}
          alt=""
          className="project-card__cover-image"
          loading="lazy"
        />
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>

        <ul className="project-card__tags" aria-label="Project tags">
          {project.tags.map((tag) => (
            <li key={tag} className="project-card__tag">
              {tag}
            </li>
          ))}
        </ul>

        <p className="project-card__description">{project.description}</p>

        <div
          className={`project-card__actions${singleAction ? ' project-card__actions--single' : ''}`}
        >
          {project.actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              className="project-card__link"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
            >
              {action.label}
              {singleAction ? (
                <span className="project-card__link-arrow" aria-hidden="true">
                  →
                </span>
              ) : null}
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}
