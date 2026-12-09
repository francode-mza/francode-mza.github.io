import type { PyramidFacet } from '@features/profile/domain/entities/PyramidFacet';
import type { PlacedItem } from '@features/profile/domain/policies/pyramidGeometry';
import { apexHeadlineLines } from '@features/profile/domain/policies/pyramidGeometry';
import { faceWidth } from '@features/profile/domain/policies/pyramidGeometry';
import { HEADLINE_INSET } from '@features/profile/domain/policies/pyramidGeometry';
import { LABEL_START } from '@features/profile/domain/policies/pyramidGeometry';
import { placeOnRows } from '@features/profile/domain/policies/pyramidGeometry';
import { PYRAMID_ROWS } from '@features/profile/domain/policies/pyramidGeometry';
import { textWidth } from '@features/profile/domain/policies/pyramidGeometry';
import { PROFILE_PYRAMID } from '@features/profile/ui/content/pyramid';
import { describe, expect, it } from 'vitest';

const placed: readonly PlacedItem<PyramidFacet>[] = placeOnRows(PROFILE_PYRAMID);

describe('the profile pyramid', (): void => {
    it('stacks the six facets from the apex down to Architecture', (): void => {
        expect(PROFILE_PYRAMID.map(facet => facet.title)).toEqual(['LEAD', 'UX', 'PRODUCTO', 'CALIDAD', 'BACKEND', 'ARQUITECTURA']);
        expect(PROFILE_PYRAMID).toHaveLength(PYRAMID_ROWS.length);
        expect(new Set(PROFILE_PYRAMID.map(facet => facet.slug)).size).toBe(PROFILE_PYRAMID.length);
    });

    it('keeps the apex and splits the remaining height into five equal rows with centered text', (): void => {
        const [apex, ...rows] = PYRAMID_ROWS;
        expect(apex).toMatchObject({ start: 0, end: 0.34, text: 0.25 });
        expect(rows.at(-1)?.end).toBe(1);

        let start = 0.34;
        for (const row of rows) {
            expect(row.start).toBe(start);
            expect(row.end - row.start).toBeCloseTo(0.132);
            expect(row.text).toBeCloseTo((row.start + row.end) / 2);
            start = row.end;
        }
    });

    it('fits every label on the discipline face', (): void => {
        for (const { item, row } of placed) {
            const label: string = row.start === 0 ? item.title : `› ${item.title}`;
            const room: number = faceWidth('discipline', row.text) * (row.start === 0 ? 0.9 : 1 - LABEL_START - 0.06);

            expect(textWidth(label, row.labelSize)).toBeLessThanOrEqual(room);
        }
    });

    it('fits every headline on one line of the AI face, and stacks the apex in two', (): void => {
        for (const { item, row } of placed) {
            if (row.start === 0) {
                expect(item.headline.length).toBeLessThanOrEqual(2);

                for (const line of apexHeadlineLines(item.headline)) {
                    expect(textWidth(line.text, row.headlineSize)).toBeLessThanOrEqual(faceWidth('ai', line.position) * 0.9);
                }
            } else {
                expect(item.headline).toHaveLength(1);
                expect(textWidth(item.headline.join(' '), row.headlineSize)).toBeLessThanOrEqual(
                    faceWidth('ai', row.text) * 0.95 - HEADLINE_INSET
                );
            }
        }
    });

    it('gives every facet its subsections and at least one practice with AI', (): void => {
        for (const facet of PROFILE_PYRAMID) {
            expect(facet.subsections.length).toBeGreaterThan(0);
            expect(facet.aiTags.length).toBeGreaterThan(0);
            expect(facet.practices.length).toBeGreaterThan(0);
        }
    });
});
