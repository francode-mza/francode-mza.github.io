import { formatYear } from '@features/career/domain/policies/formatPeriod';
import type { CareerEntry } from '@features/career/ui/content/CareerEntry';
import { isExperienceGroup } from '@features/career/ui/content/CareerEntry';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

interface CareerSummaryProps {
    readonly entries: readonly CareerEntry[];
}

interface SummaryLine {
    readonly detail: string;
    readonly lead: string;
    readonly year: string;
}

function summaryLine(entry: CareerEntry): SummaryLine {
    return isExperienceGroup(entry)
        ? { detail: entry.summary, lead: entry.title, year: entry.start }
        : { detail: entry.role, lead: entry.organization, year: formatYear(entry.start) };
}

export function CareerSummary({ entries }: CareerSummaryProps): ReactElement {
    return (
        <nav aria-labelledby='trayectoria-resumen-title' className='fc-career-summary'>
            <h2 className='fc-career-heading' id='trayectoria-resumen-title'>Resumen</h2>
            <ol className='fc-career-summary__list'>
                {entries.map((entry: CareerEntry): ReactElement => {
                    const { detail, lead, year }: SummaryLine = summaryLine(entry);

                    return (
                        <li className='fc-branch fc-career-summary__item' key={entry.slug}>
                            <span className='fc-career-summary__year'>{year}</span>
                            <Link className='fc-career-summary__link' to={`#${entry.slug}`}>
                                {lead} · <span className='fc-career-summary__detail'>{detail}</span>
                            </Link>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
