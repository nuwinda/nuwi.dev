import { Link } from "react-router";
import type { Project } from "../data/projects";
import "./ProjectCard.css";

export function ProjectCard({ project, headingLevel: Heading = "h2" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const { slug, title, tagline, category, tags, desc, year, url, status, layout, images } = project;
  const content = (
    <>
      <div className="project-card__text">
        <div className="project-card__meta">
          <span>{category}</span>
          <span>{year}</span>
          {status && <span className="project-card__status">{status}</span>}
        </div>
        <Heading className="project-card__title">{title}</Heading>
        <p className="project-card__tagline">{tagline}</p>
        <p className="project-card__desc">{desc}</p>
        <div className="project-card__tags">
          {tags.map((t) => <span key={t}>{t}</span>)}
        </div>
        {!status && (
          <span className="project-card__more">
            {url ? "Visit the website" : "Read the case study"} <span aria-hidden="true">{url ? "↗" : "→"}</span>
          </span>
        )}
      </div>
      <div className={`project-card__art project-card__art--${layout}`}>
        {images.map(({ src, alt, width, height }) => (
          <img key={src} src={src} alt={alt} width={width} height={height} />
        ))}
      </div>
    </>
  );

  if (status) return <article className="project-card">{content}</article>;

  return url ? (
    <a href={url} target="_blank" rel="noreferrer" className="project-card">{content}</a>
  ) : (
    <Link to={`/projects/${slug}`} className="project-card">{content}</Link>
  );
}
