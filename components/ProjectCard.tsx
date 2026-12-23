import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/types';

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`project-card ${project.featured ? 'featured' : ''}`}>
      <div className="project-art">
        <Image src={project.image} alt={`${project.name} project preview`} fill sizes="(max-width: 800px) 100vw, 50vw" />
        <span className="project-number">0{index + 1}</span>
        <span className="project-status">{project.status}</span>
      </div>
      <div className="project-copy">
        <p className="eyebrow">{project.eyebrow}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <p className="contribution"><strong>My contribution:</strong> {project.contribution}</p>
        <div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        <div className="project-links">
          <a href={project.repository} target="_blank" rel="noreferrer"><Github size={16}/> Source code <ArrowUpRight size={15}/></a>
          {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={15}/></a>}
        </div>
      </div>
    </article>
  );
}
