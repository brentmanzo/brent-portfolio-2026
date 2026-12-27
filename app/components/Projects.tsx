import type { Project } from "../../lib/portfolio-content";
import ProjectPreview from "./ProjectPreview";

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <h2 id="projects-title">Projects</h2>
          <p className="lead">
            A few things I have built and shipped for client projects.
          </p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.id}>
              <div className="project-text">
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.name} on GitHub (opens in a new tab)`}
                    >
                      GitHub
                    </a>
                  )}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View the live ${project.name} project (opens in a new tab)`}
                  >
                    Live project
                  </a>
                </div>
              </div>
              <ProjectPreview project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
