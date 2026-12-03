import { formatPeriod } from '@features/career/domain/policies/formatPeriod';
import { formatYear } from '@features/career/domain/policies/formatPeriod';
import type { ContributionEntry, ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import { contributionPath } from '@features/career/ui/routes/careerRoutes';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

interface ExperienceItemProps {
    readonly experience: ExperienceEntry;
}

export function ExperienceItem({ experience }: ExperienceItemProps): ReactElement {
    return (
        <li className='fc-experience' id={experience.slug}>
            <span aria-hidden='true' className='fc-experience__year'>{formatYear(experience.start)}</span>
            <h3 className='fc-experience__role'>{experience.role} · {experience.organization}</h3>
            <p className='fc-experience__period'>{formatPeriod(experience.start, experience.end)}</p>
            <p className='fc-experience__summary'>{experience.summary}</p>
            {experience.contributions.length > 0 && (
                <ul className='fc-experience__branches'>
                    {experience.contributions.map((contribution: ContributionEntry): ReactElement => (
                        <li className='fc-branch' key={contribution.slug}>
                            <h4 className='fc-branch__title'>
                                {contribution.Body === undefined
                                    ? contribution.title
                                    : (
                                        <Link className='fc-branch__link' to={contributionPath(experience, contribution)}>
                                            {contribution.title}
                                        </Link>
                                    )}
                            </h4>
                            <p className='fc-branch__summary'>{contribution.summary}</p>
                        </li>
                    ))}
                </ul>
            )}
        </li>
    );
}
