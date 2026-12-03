import { ExperienceItem } from '@features/career/ui/components/ExperienceItem';
import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import { CAREER_DESCRIPTION } from '@features/career/ui/routes/careerRoutes';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import type { ReactElement } from 'react';
import '@features/career/ui/styles/career.css';

interface CareerPageProps {
    readonly experiences: readonly ExperienceEntry[];
    readonly metadata: RouteMetadata;
}

export function CareerPage({ experiences, metadata }: CareerPageProps): ReactElement {
    useDocumentMetadata(metadata);

    return (
        <section aria-labelledby='trayectoria-title' className='fc-section'>
            <div className='fc-shell'>
                <header className='fc-page-heading'>
                    <h1 className='fc-title' id='trayectoria-title'>Trayectoria</h1>
                    <p className='fc-lead'>{CAREER_DESCRIPTION}</p>
                </header>
                <ul className='fc-experiences'>
                    {experiences.map((experience: ExperienceEntry): ReactElement => (
                        <ExperienceItem experience={experience} key={experience.slug} />
                    ))}
                </ul>
            </div>
        </section>
    );
}
