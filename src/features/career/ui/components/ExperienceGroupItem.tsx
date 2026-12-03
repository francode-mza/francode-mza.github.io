import type { ExperienceGroup } from '@features/career/domain/entities/ExperienceGroup';
import type { Position } from '@features/career/domain/entities/Position';
import { formatYearRange } from '@features/career/domain/policies/formatPeriod';
import type { ReactElement } from 'react';

interface ExperienceGroupItemProps {
    readonly group: ExperienceGroup;
}

export function ExperienceGroupItem({ group }: ExperienceGroupItemProps): ReactElement {
    return (
        <li className='fc-experience' id={group.slug}>
            <span aria-hidden='true' className='fc-experience__year'>{group.start}</span>
            <h3 className='fc-experience__role'>{group.title}</h3>
            <p className='fc-experience__period'>{formatYearRange(group.start, group.end)}</p>
            <ul className='fc-experience__branches'>
                {group.positions.map((position: Position): ReactElement => (
                    <li className='fc-branch' key={`${position.role} · ${position.organization}`}>
                        <p className='fc-branch__title'>{position.role} · {position.organization}</p>
                    </li>
                ))}
            </ul>
        </li>
    );
}
