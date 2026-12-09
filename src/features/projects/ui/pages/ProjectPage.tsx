import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import { PROJECT_KIND_LABELS } from '@features/projects/ui/content/projectKindLabels';
import { PROJECTS_PATH } from '@features/projects/ui/routes/projectPaths';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import { ContentArticle } from '@shared/ui/ContentArticle';
import type { ReactElement } from 'react';
import '@features/projects/ui/styles/project-section-index.css';
import '@shared/ui/diagram.css';

interface ProjectPageProps {
    readonly metadata: RouteMetadata;
    readonly project: ProjectEntry;
}

export function ProjectPage({ metadata, project }: ProjectPageProps): ReactElement {
    useDocumentMetadata(metadata);

    return (
        <ContentArticle
            back={{ label: 'Volver a los proyectos', to: PROJECTS_PATH }}
            eyebrow={`Proyecto · ${PROJECT_KIND_LABELS[project.kind]} · ${project.vertical}`}
            lead={project.summary}
            title={project.title}
        >
            <project.Body />
        </ContentArticle>
    );
}
