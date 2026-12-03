import { ExperienceItem } from '@features/career/ui/components/ExperienceItem';
import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import { CAREER_DESCRIPTION } from '@features/career/ui/routes/careerRoutes';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import { ContentArticle } from '@shared/ui/ContentArticle';
import type { ReactElement } from 'react';
import '@features/career/ui/styles/career.css';

interface CareerPageProps {
    readonly experiences: readonly ExperienceEntry[];
    readonly metadata: RouteMetadata;
}

export function CareerPage({ experiences, metadata }: CareerPageProps): ReactElement {
    useDocumentMetadata(metadata);

    return (
        <ContentArticle back={{ label: 'Volver al inicio', to: '/' }} eyebrow='Trayectoria' lead={CAREER_DESCRIPTION} title='Trayectoria'>
            <ul className='fc-experiences'>
                {experiences.map((experience: ExperienceEntry): ReactElement => (
                    <ExperienceItem experience={experience} key={experience.slug} />
                ))}
            </ul>
        </ContentArticle>
    );
}
