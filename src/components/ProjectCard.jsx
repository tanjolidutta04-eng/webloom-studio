import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project, index = 0, compact = false }) {
  return <article className={`project-card project-${project.tone} ${compact ? "project-compact" : ""}`}>
    <Link to={`/work/${project.slug}`} className="project-visual" aria-label={`View ${project.name} project`}>
      <div className="project-art">
        <span className="art-index">WEBLOOM® / SELECTED WORK</span>
        <div className="art-shape"><span>{project.name.split(" ")[0]}</span></div>
        <span className="art-caption">{project.type}</span>
      </div>
      <span className="project-open"><ArrowUpRight size={18} /></span>
    </Link>
    <div className="project-meta">
      <div><span className="eyebrow">{project.type}</span><h3>{project.name}</h3></div>
      <span className="project-year">{project.year} <span>↗</span></span>
    </div>
  </article>;
}