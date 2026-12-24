import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/types';

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`project-card ${project.featured ? 'featured' : ''}`}>
      <div className="project-art">
        {project.image ? (
          <Image src={project.image} alt={`${project.name} logo`} fill sizes="(max-width: 800px) 100vw, 50vw" />
        ) : (
          <div className="project-art-fallback" aria-label={`${project.name} logo unavailable`}>
            <span>{project.name === 'Scientific Calculator' ? 'SC' : project.name.slice(0, 2).toUpperCase()}</span>
          </div>
        )}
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
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live Website <ArrowUpRight size={15}/></a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">{project.demo.includes('youtube.com') ? 'Video Demo' : 'Demo'} <ArrowUpRight size={15}/></a>}
          {project.repository && <a href={project.repository} target="_blank" rel="noopener noreferrer"><Github size={16}/> Source Code <ArrowUpRight size={15}/></a>}
        </div>
      </div>
    </article>
  );
}
