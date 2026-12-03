import { formatPeriod } from '@features/career/domain/policies/formatPeriod';
import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import { EXPERIENCES } from '@features/career/ui/content/experiences';
import { CAREER_PATH } from '@features/career/ui/routes/careerRoutes';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import '@features/career/ui/styles/career.css';

interface CareerSummarySectionProps {
    readonly experiences?: readonly ExperienceEntry[];
}

export function CareerSummarySection({ experiences = EXPERIENCES }: CareerSummarySectionProps): ReactElement | null {
    if (experiences.length === 0) {
        return null;
    }

    return (
        <section aria-labelledby='trayectoria-title' className='fc-section' id='trayectoria'>
            <div className='fc-shell'>
                <h2 className='fc-heading' id='trayectoria-title'>Trayectoria</h2>
                <ul className='fc-career-summary'>
                    {experiences.map((experience: ExperienceEntry): ReactElement => (
                        <li className='fc-career-summary__item' key={experience.slug}>
                            <h3 className='fc-career-summary__role'>{experience.role} · {experience.organization}</h3>
                            <p className='fc-career-summary__period'>{formatPeriod(experience.start, experience.end)}</p>
                        </li>
                    ))}
                </ul>
                <Link className='fc-career-summary__more' to={CAREER_PATH}>Ver la trayectoria completa</Link>
            </div>
        </section>
    );
}
