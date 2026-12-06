import Link from "next/link";
import Image from "next/image";
import WorkbenchFilm from "./WorkbenchFilm";
import type { Project } from "@/data/projects";
export default function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  if (project.slug === "babymilu")
    return (
      <Link
        href={`/projects/${project.slug}`}
        className="project-card project-milu"
        aria-labelledby="milu-feature-link milu-feature-question"
      >
        <div className="milu-feature-photo">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(max-width: 700px) 88vw, (max-width: 1440px) 50vw, 720px"
            priority={priority}
          />
        </div>
        <div className="milu-feature-copy">
          <p className="milu-feature-byline"><strong>{project.subtitle}</strong> · {project.category}</p>
          <h2 id="milu-feature-question">{project.title}</h2>
          <p>{project.description}</p>
          <span id="milu-feature-link" className="milu-feature-link">Read the BabyMilu story <span aria-hidden="true">→</span></span>
        </div>
      </Link>
    );
  const invitations: Record<string, string> = {
    robotics: "wanna collab?",
    wiser: "a formative story",
    bridge: "a little closer",
    "multi-agent": "let’s brainstorm",
  };
  const invitation = invitations[project.slug] || "take a look";
  if (project.slug === "robotics")
    return (
      <article className="project-card project-robotics">
        <div className="project-image">
          <WorkbenchFilm />
          <Link
            className="workbench-film-link"
            href={`/projects/${project.slug}`}
            aria-label="Explore my robotics story"
          >
            <span className="project-open">{invitation}</span>
          </Link>
        </div>
        <Link className="project-story" href={`/projects/${project.slug}`}>
          <div className="project-caption">
            <h3>{project.title}</h3>
            <span>{project.category}</span>
          </div>
          <p>{project.subtitle}</p>
        </Link>
      </article>
    );
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`project-card project-${project.tone}`}
    >
      <div className="project-image">
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(max-width: 700px) 100vw, 60vw"
          priority={priority}
        />
        <span className="project-open">{invitation}</span>
      </div>
      <div className="project-caption">
        <h3>{project.title}</h3>
        <span>{project.category}</span>
      </div>
      <p>{project.subtitle}</p>
    </Link>
  );
}
