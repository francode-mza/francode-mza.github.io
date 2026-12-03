import { formatPeriod } from '@features/career/domain/policies/formatPeriod';
import type { ContributionEntry, ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import { contributionPath } from '@features/career/ui/routes/careerRoutes';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';

interface ExperienceItemProps {
    readonly experience: ExperienceEntry;
}

export function ExperienceItem({ experience }: ExperienceItemProps): ReactElement {
    return (
        <li className='fc-experience'>
            <div className='fc-experience__card'>
                <h2 className='fc-experience__role'>{experience.role} · {experience.organization}</h2>
                <p className='fc-experience__period'>{formatPeriod(experience.start, experience.end)}</p>
                <p className='fc-experience__summary'>{experience.summary}</p>
                {experience.contributions.length > 0 && (
                    <ul className='fc-experience__contributions'>
                        {experience.contributions.map((contribution: ContributionEntry): ReactElement => (
                            <li className='fc-contribution' key={contribution.slug}>
                                <h3 className='fc-contribution__title'>
                                    {contribution.Body === undefined
                                        ? contribution.title
                                        : (
                                            <Link className='fc-contribution__link' to={contributionPath(experience, contribution)}>
                                                {contribution.title}
                                            </Link>
                                        )}
                                </h3>
                                <p className='fc-contribution__summary'>{contribution.summary}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </li>
    );
}
