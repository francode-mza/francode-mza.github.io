import type { ProfileFacet } from '@features/profile/domain/entities/ProfileFacet';
import type { RadarPoint } from '@features/profile/domain/policies/skillRadar';
import { radarPoint } from '@features/profile/domain/policies/skillRadar';
import { radarPolygonPoints } from '@features/profile/domain/policies/skillRadar';
import { SKILL_SCORE_MAX } from '@features/profile/domain/policies/skillRadar';
import type { ReactElement } from 'react';
import '@features/profile/ui/styles/radar-chart.css';

interface ProfileRadarChartProps {
    readonly facets: readonly ProfileFacet[];
}

const RADIUS: number = 120;

const VERTEX_SIZE: number = 6;

const RING_LEVELS: readonly number[] = Array.from({ length: SKILL_SCORE_MAX }, (_: unknown, index: number): number => index + 1);

function scoreDistance(facet: ProfileFacet): number {
    return (RADIUS * facet.score) / SKILL_SCORE_MAX;
}

export function ProfileRadarChart({ facets }: ProfileRadarChartProps): ReactElement {
    return (
        <svg aria-hidden='true' className='fc-radar-chart' viewBox='-132 -132 264 264'>
            {RING_LEVELS.map((level: number): ReactElement => (
                <polygon
                    className='fc-radar-chart__ring'
                    key={level}
                    points={radarPolygonPoints(facets.map((): number => (RADIUS * level) / SKILL_SCORE_MAX))}
                />
            ))}
            {facets.map((facet: ProfileFacet, index: number): ReactElement => {
                const end: RadarPoint = radarPoint(index, facets.length, RADIUS);

                return <line className='fc-radar-chart__spoke' key={facet.slug} x1={0} x2={end.x} y1={0} y2={end.y} />;
            })}
            <polygon className='fc-radar-chart__area' points={radarPolygonPoints(facets.map(scoreDistance))} />
            {facets.map((facet: ProfileFacet, index: number): ReactElement => {
                const vertex: RadarPoint = radarPoint(index, facets.length, scoreDistance(facet));

                return (
                    <rect
                        className='fc-radar-chart__vertex'
                        height={VERTEX_SIZE}
                        key={facet.slug}
                        width={VERTEX_SIZE}
                        x={vertex.x - VERTEX_SIZE / 2}
                        y={vertex.y - VERTEX_SIZE / 2}
                    />
                );
            })}
        </svg>
    );
}
