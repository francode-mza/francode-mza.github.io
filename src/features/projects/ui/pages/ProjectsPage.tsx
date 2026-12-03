import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import { PROJECT_KIND_LABELS } from '@features/projects/ui/content/projectKindLabels';
import { projectPath } from '@features/projects/ui/routes/projectRoutes';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import '@features/projects/ui/styles/projects.css';

interface ProjectsPageProps {
    readonly lead: string;
    readonly metadata: RouteMetadata;
    readonly projects: readonly ProjectEntry[];
}

export function ProjectsPage({ lead, metadata, projects }: ProjectsPageProps): ReactElement {
    useDocumentMetadata(metadata);

    return (
        <section aria-labelledby='proyectos-title' className='fc-section'>
            <div className='fc-shell'>
                <header className='fc-page-heading'>
                    <h1 className='fc-title' id='proyectos-title'>Proyectos</h1>
                    <p className='fc-lead'>{lead}</p>
                </header>
                <ul className='fc-projects'>
                    {projects.map((project: ProjectEntry): ReactElement => (
                        <li className='fc-projects__item' key={project.slug}>
                            <p className='fc-eyebrow'>{PROJECT_KIND_LABELS[project.kind]}</p>
                            <h2 className='fc-projects__name'>
                                <Link className='fc-projects__link' to={projectPath(project.slug)}>{project.title}</Link>
                            </h2>
                            <p className='fc-projects__summary'>{project.summary}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
