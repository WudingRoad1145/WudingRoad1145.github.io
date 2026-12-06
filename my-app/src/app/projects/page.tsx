import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { archivedProjects, projects } from "@/data/projects";
import s from "./questions.module.css";
export const metadata = { title: "Work — Yán Fēng" };
export default function ProjectsPage() {
  return (
    <main className="work-page">
      <header className={s.heading}>
        <div className={s.introduction}>
          <div className={s.origin}>
            <h1>A collection of <em>questions</em></h1>
            <p className={s.intro}>
              Growing up, my parents called me a “question baby.” I just kept asking
              and asking.
            </p>
            <p className={s.intro}>
              Eventually, I found questions my parents, teachers, and textbooks
              couldn’t answer for me. So I started building things to explore them :)
            </p>
            <Link className={s.miluIntroLink} href="/projects/babymilu">Start with BabyMilu <span aria-hidden="true">→</span></Link>
          </div>
          <section className={s.current} aria-labelledby="current-question">
            <span className="small-label">Question lingering in my head somewhere</span>
            <h2 id="current-question">
              Are we building <em><span className={s.keep}>human-centered</span> abundance</em>—or <span className={s.keep}>machine-centered</span> efficiency?
            </h2>
            <p className={s.question}>
              Whose goals define efficiency, and who receives what it produces?
            </p>
            <p className={s.reflection}>
              I’m interested in human-centered abundance: more time, agency, room to learn,
              and room to care. When I build more capable systems, am I expanding those
              possibilities—or asking people to organize more of their lives around the systems?
            </p>
          </section>
        </div>
      </header>
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={index < 2}
          />
        ))}
      </div>
      <section className="other-work">
        <h2>A few personal pursuits</h2>
        <Link href="/projects/big-woman">
          <span>BIG WOMAN</span>
          <span>Strength, beauty & becoming</span>
        </Link>
        <Link href="/projects/miscellaneous">
          <span>无用之用</span>
          <span>Art & other experiments</span>
        </Link>
      </section>
      <section className="other-work" aria-labelledby="archive-title">
        <h2 id="archive-title">Archive</h2>
        {archivedProjects.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`}>
            <span>{project.title}</span>
            <span>
              {project.category} · {project.subtitle}
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
