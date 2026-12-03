import type { ContributionEntry, ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import { CAREER_PATH } from '@features/career/ui/routes/careerRoutes';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import { ContentArticle } from '@shared/ui/ContentArticle';
import type { ReactElement } from 'react';

interface ContributionPageProps {
    readonly Body: () => ReactElement;
    readonly contribution: ContributionEntry;
    readonly experience: ExperienceEntry;
    readonly metadata: RouteMetadata;
}

export function ContributionPage({ Body, contribution, experience, metadata }: ContributionPageProps): ReactElement {
    useDocumentMetadata(metadata);

    return (
        <ContentArticle
            back={{ label: 'Volver a la trayectoria', to: CAREER_PATH }}
            eyebrow={`${experience.role} · ${experience.organization}`}
            lead={contribution.summary}
            title={contribution.title}
        >
            <Body />
        </ContentArticle>
    );
}
