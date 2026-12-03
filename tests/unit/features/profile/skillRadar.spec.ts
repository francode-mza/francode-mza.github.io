import type { RadarLabelPlacement } from '@features/profile/domain/policies/skillRadar';
import { radarLabelPlacement } from '@features/profile/domain/policies/skillRadar';
import { radarPoint } from '@features/profile/domain/policies/skillRadar';
import { radarPolygonPoints } from '@features/profile/domain/policies/skillRadar';
import { describe, expect, it } from 'vitest';

describe('skill radar geometry', (): void => {
    it('starts the first axis at the top and turns clockwise', (): void => {
        expect(radarPoint(0, 4, 10)).toEqual({ x: 0, y: -10 });
        expect(radarPoint(1, 4, 10)).toEqual({ x: 10, y: 0 });
        expect(radarPoint(2, 4, 10)).toEqual({ x: 0, y: 10 });
        expect(radarPoint(3, 4, 10)).toEqual({ x: -10, y: 0 });
    });

    it('rounds every coordinate to two decimals so the prerender and the browser print the same markup', (): void => {
        expect(radarPoint(1, 7, 100)).toEqual({ x: 78.18, y: -62.35 });
    });

    it('joins one vertex per distance into polygon points', (): void => {
        expect(radarPolygonPoints([10, 5, 10, 5])).toBe('0,-10 5,0 0,10 -5,0');
    });

    it('anchors each label away from the centre and on the side of its axis', (): void => {
        const placements: readonly RadarLabelPlacement[] = [0, 1, 2, 3, 4, 5].map((index: number): RadarLabelPlacement =>
            radarLabelPlacement(index, 6, 100)
        );

        expect(placements.map((placement: RadarLabelPlacement): string => `${placement.anchor} ${placement.side}`)).toEqual([
            'middle above',
            'start beside',
            'start beside',
            'middle below',
            'end beside',
            'end beside'
        ]);
    });

    it('places a label above when its axis leans upwards', (): void => {
        expect(radarLabelPlacement(1, 7, 100)).toEqual({ anchor: 'start', side: 'above', x: 78.18, y: -62.35 });
    });
});
