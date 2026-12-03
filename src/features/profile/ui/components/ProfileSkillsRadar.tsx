import type { ProfileSkill } from '@features/profile/domain/entities/ProfileSkill';
import type { RadarLabelPlacement } from '@features/profile/domain/policies/skillRadar';
import type { RadarLabelSide } from '@features/profile/domain/policies/skillRadar';
import type { RadarPoint } from '@features/profile/domain/policies/skillRadar';
import { radarLabelPlacement } from '@features/profile/domain/policies/skillRadar';
import { radarPoint } from '@features/profile/domain/policies/skillRadar';
import { radarPolygonPoints } from '@features/profile/domain/policies/skillRadar';
import { SKILL_SCORE_MAX } from '@features/profile/domain/policies/skillRadar';
import type { ReactElement } from 'react';

interface ProfileSkillsRadarProps {
    readonly skills: readonly ProfileSkill[];
}

const RADIUS: number = 130;

const LABEL_GAP: number = 16;

const LINE_HEIGHT: number = 19;

const VERTEX_SIZE: number = 6;

const RING_SHARES: readonly number[] = [0.25, 0.5, 0.75, 1];

const VIEW_BOX: string = '-238 -188 504 364';

const FIRST_LINE_OFFSET: Readonly<Record<RadarLabelSide, number>> = { above: -LINE_HEIGHT - 4, below: 14, beside: -3 };

function radarDescription(skills: readonly ProfileSkill[]): string {
    const scores: string = skills.map((skill: ProfileSkill): string => `${skill.label} ${skill.score}`).join(', ');

    return `Habilidades, con un puntaje sobre ${SKILL_SCORE_MAX}: ${scores}.`;
}

function scoreDistance(skill: ProfileSkill): number {
    return (RADIUS * skill.score) / SKILL_SCORE_MAX;
}

export function ProfileSkillsRadar({ skills }: ProfileSkillsRadarProps): ReactElement {
    const count: number = skills.length;

    return (
        <div className='fc-radar'>
            <svg aria-label={radarDescription(skills)} className='fc-radar__chart' role='img' viewBox={VIEW_BOX}>
                {RING_SHARES.map((share: number): ReactElement => (
                    <polygon
                        className='fc-radar__ring'
                        key={share}
                        points={radarPolygonPoints(skills.map((): number => RADIUS * share))}
                    />
                ))}
                {skills.map((skill: ProfileSkill, index: number): ReactElement => {
                    const end: RadarPoint = radarPoint(index, count, RADIUS);

                    return <line className='fc-radar__spoke' key={skill.label} x1={0} x2={end.x} y1={0} y2={end.y} />;
                })}
                <polygon className='fc-radar__area' points={radarPolygonPoints(skills.map(scoreDistance))} />
                {skills.map((skill: ProfileSkill, index: number): ReactElement => {
                    const vertex: RadarPoint = radarPoint(index, count, scoreDistance(skill));

                    return (
                        <rect
                            className='fc-radar__vertex'
                            height={VERTEX_SIZE}
                            key={skill.label}
                            width={VERTEX_SIZE}
                            x={vertex.x - VERTEX_SIZE / 2}
                            y={vertex.y - VERTEX_SIZE / 2}
                        />
                    );
                })}
                {skills.map((skill: ProfileSkill, index: number): ReactElement => {
                    const label: RadarLabelPlacement = radarLabelPlacement(index, count, RADIUS + LABEL_GAP);
                    const firstLine: number = label.y + FIRST_LINE_OFFSET[label.side];

                    return (
                        <g aria-hidden='true' key={skill.label}>
                            <text className='fc-radar__label' textAnchor={label.anchor} x={label.x} y={firstLine}>{skill.label}</text>
                            <text className='fc-radar__score' textAnchor={label.anchor} x={label.x} y={firstLine + LINE_HEIGHT}>
                                {`${skill.score}/${SKILL_SCORE_MAX}`}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}
