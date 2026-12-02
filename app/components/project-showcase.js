import Image from 'next/image';

import { siteContent } from '../../lib/site-content';
import Icon from './ui-icon';

export default function ProjectShowcase({ compact = false }) {
  return (
    <div className={`project-showcase${compact ? ' project-showcase--compact' : ''}`}>
      {siteContent.projects.map((project, index) => (
        <a
          key={project.name}
          className={`project-story project-story--${project.slug}`}
          href={project.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={project.linkText}
        >
          <div className="project-story__visual">
            <Image
              src={project.image}
              alt={`${project.name} logo`}
              width={project.imageWidth}
              height={project.imageHeight}
              sizes="(max-width: 820px) 72vw, 24vw"
              className="project-logo"
              unoptimized
            />
          </div>

          <div className="project-story__copy">
            <div className="project-story__meta">
              <span>0{index + 1}</span>
              <p>{project.role} &middot; {project.domain}</p>
            </div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <span className="project-story__visit">
              {project.linkText} <Icon name="arrow" />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
