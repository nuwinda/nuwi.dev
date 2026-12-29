import { Link } from "react-router";
import type { Project } from "../data/projects";
import "./ProjectCard.css";

export function ProjectCard({ project, headingLevel: Heading = "h2" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const { slug, title, tagline, category, tags, desc, year, images } = project;
  return (
    <Link to={`/projects/${slug}`} className="project-card">
      <div className="project-card__text">
        <div className="project-card__meta">
          <span>{category}</span>
          <span>{year}</span>
        </div>
        <Heading className="project-card__title">{title}</Heading>
        <p className="project-card__tagline">{tagline}</p>
        <p className="project-card__desc">{desc}</p>
        <div className="project-card__tags">
          {tags.map((t) => <span key={t}>{t}</span>)}
        </div>
        <span className="project-card__more">
          Read the case study <span aria-hidden="true">→</span>
        </span>
      </div>
      <div className="project-card__art">
        {images.map(({ src, alt }) => (
          <img key={src} src={src} alt={alt} width={720} height={900} />
        ))}
      </div>
    </Link>
  );
}
