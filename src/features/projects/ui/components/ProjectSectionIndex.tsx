import type { ProjectSectionEntry } from '@features/projects/ui/content/ProjectEntry';
import { projectSectionPath } from '@features/projects/ui/routes/projectPaths';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

interface ProjectSectionIndexProps {
    readonly projectSlug: string;
    readonly sections: readonly ProjectSectionEntry[];
}

export function ProjectSectionIndex({ projectSlug, sections }: ProjectSectionIndexProps): ReactElement {
    return (
        <nav aria-labelledby='secciones-del-proyecto' className='fc-project-section-index'>
            <h2 className='fc-project-section-index__title' id='secciones-del-proyecto'>Para profundizar</h2>
            <ul className='fc-project-section-index__list'>
                {sections.map((section: ProjectSectionEntry): ReactElement => (
                    <li className='fc-project-section-index__item' id={section.slug} key={section.slug}>
                        <h3 className='fc-project-section-index__heading'>
                            <Link to={projectSectionPath(projectSlug, section.slug)}>{section.title}</Link>
                        </h3>
                        <p className='fc-project-section-index__summary'>{section.summary}</p>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
