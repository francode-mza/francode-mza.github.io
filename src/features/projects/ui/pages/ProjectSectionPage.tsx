import type { ProjectEntry, ProjectSectionEntry } from '@features/projects/ui/content/ProjectEntry';
import { projectPath } from '@features/projects/ui/routes/projectPaths';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import { ContentArticle } from '@shared/ui/ContentArticle';
import type { ReactElement } from 'react';
import '@shared/ui/diagram.css';

interface ProjectSectionPageProps {
    readonly metadata: RouteMetadata;
    readonly project: ProjectEntry;
    readonly section: ProjectSectionEntry;
}

export function ProjectSectionPage({ metadata, project, section }: ProjectSectionPageProps): ReactElement {
    useDocumentMetadata(metadata);

    return (
        <ContentArticle
            back={{ label: `Volver a ${project.title}`, to: projectPath(project.slug) }}
            backAtTop
            eyebrow={project.title}
            lead={section.summary}
            title={section.title}
        >
            <section.Body />
        </ContentArticle>
    );
}
