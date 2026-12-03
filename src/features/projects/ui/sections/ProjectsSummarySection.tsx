import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import { PROJECT_KIND_LABELS } from '@features/projects/ui/content/projectKindLabels';
import { PROJECTS } from '@features/projects/ui/content/projects';
import { PROJECTS_LEAD } from '@features/projects/ui/content/projectsLead';
import { projectPath } from '@features/projects/ui/routes/projectRoutes';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import '@features/projects/ui/styles/projects.css';

interface ProjectsSummarySectionProps {
    readonly lead?: string;
    readonly projects?: readonly ProjectEntry[];
}

export function ProjectsSummarySection({ lead = PROJECTS_LEAD, projects = PROJECTS }: ProjectsSummarySectionProps): ReactElement | null {
    if (projects.length === 0) {
        return null;
    }

    return (
        <section aria-labelledby='proyectos-title' className='fc-section' id='proyectos'>
            <div className='fc-shell'>
                <h2 className='fc-heading' id='proyectos-title'>Proyectos</h2>
                <p className='fc-projects__lead'>{lead}</p>
                <ul className='fc-projects'>
                    {projects.map((project: ProjectEntry): ReactElement => (
                        <li className='fc-projects__item' key={project.slug}>
                            <p className='fc-eyebrow'>{PROJECT_KIND_LABELS[project.kind]}</p>
                            <h3 className='fc-projects__name'>
                                <Link className='fc-projects__link' to={projectPath(project.slug)}>{project.title}</Link>
                            </h3>
                            <p className='fc-projects__summary'>{project.summary}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
