import { CareerSummary } from '@features/career/ui/components/CareerSummary';
import { ExperienceGroupItem } from '@features/career/ui/components/ExperienceGroupItem';
import { ExperienceItem } from '@features/career/ui/components/ExperienceItem';
import type { CareerEntry } from '@features/career/ui/content/CareerEntry';
import { isExperienceGroup } from '@features/career/ui/content/CareerEntry';
import { CAREER_DESCRIPTION } from '@features/career/ui/routes/careerRoutes';
import type { RouteMetadata } from '@shared/seo/routeMetadata';
import { useDocumentMetadata } from '@shared/seo/useDocumentMetadata';
import type { ReactElement } from 'react';
import '@features/career/ui/styles/career.css';

interface CareerPageProps {
    readonly entries: readonly CareerEntry[];
    readonly metadata: RouteMetadata;
}

export function CareerPage({ entries, metadata }: CareerPageProps): ReactElement {
    useDocumentMetadata(metadata);

    return (
        <section aria-labelledby='trayectoria-title' className='fc-section'>
            <div className='fc-shell'>
                <header className='fc-page-heading'>
                    <h1 className='fc-title' id='trayectoria-title'>Trayectoria</h1>
                    <p className='fc-lead'>{CAREER_DESCRIPTION}</p>
                </header>
                <CareerSummary entries={entries} />
                <section aria-labelledby='trayectoria-detalle-title' className='fc-career-detail'>
                    <h2 className='fc-career-heading' id='trayectoria-detalle-title'>Detalle</h2>
                    <ul className='fc-experiences'>
                        {entries.map((entry: CareerEntry): ReactElement =>
                            isExperienceGroup(entry)
                                ? <ExperienceGroupItem group={entry} key={entry.slug} />
                                : <ExperienceItem experience={entry} key={entry.slug} />
                        )}
                    </ul>
                </section>
            </div>
        </section>
    );
}
