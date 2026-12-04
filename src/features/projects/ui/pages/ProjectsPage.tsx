import type { ProjectGroup } from '@features/projects/domain/policies/groupProjectsByKind';
import { groupProjectsByKind } from '@features/projects/domain/policies/groupProjectsByKind';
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
                <div className='fc-projects'>
                    {groupProjectsByKind(projects).map((group: ProjectGroup<ProjectEntry>): ReactElement => (
                        <section aria-labelledby={`proyectos-${group.kind}-title`} className='fc-projects__group' key={group.kind}>
                            <h2 className='fc-projects__kind' id={`proyectos-${group.kind}-title`}>{PROJECT_KIND_LABELS[group.kind]}</h2>
                            <ul className='fc-projects__list'>
                                {group.projects.map((project: ProjectEntry): ReactElement => (
                                    <li className='fc-projects__item' key={project.slug}>
                                        <div className='fc-projects__heading'>
                                            <h3 className='fc-projects__name'>
                                                <Link className='fc-projects__link' to={projectPath(project.slug)}>{project.title}</Link>
                                            </h3>
                                            <p className='fc-projects__vertical'>{project.vertical}</p>
                                        </div>
                                        <p className='fc-projects__summary'>{project.summary}</p>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
            </div>
        </section>
    );
}
