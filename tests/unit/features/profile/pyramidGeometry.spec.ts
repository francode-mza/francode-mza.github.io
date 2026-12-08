import type { PyramidRow } from '@features/profile/domain/policies/pyramidGeometry';
import { apexHeadlineLines } from '@features/profile/domain/policies/pyramidGeometry';
import { baselineOffset } from '@features/profile/domain/policies/pyramidGeometry';
import { dividerPoints } from '@features/profile/domain/policies/pyramidGeometry';
import { facePoint } from '@features/profile/domain/policies/pyramidGeometry';
import { faceTextTransform } from '@features/profile/domain/policies/pyramidGeometry';
import { faceWidth } from '@features/profile/domain/policies/pyramidGeometry';
import { levelSpans } from '@features/profile/domain/policies/pyramidGeometry';
import { placeOnRows } from '@features/profile/domain/policies/pyramidGeometry';
import { PYRAMID_ROWS } from '@features/profile/domain/policies/pyramidGeometry';
import { pyramidPoint } from '@features/profile/domain/policies/pyramidGeometry';
import { rowFacePoints } from '@features/profile/domain/policies/pyramidGeometry';
import { sameLevelDividers } from '@features/profile/domain/policies/pyramidGeometry';
import { textWidth } from '@features/profile/domain/policies/pyramidGeometry';
import { describe, expect, it } from 'vitest';

const [APEX_ROW, SECOND_ROW, THIRD_ROW] = PYRAMID_ROWS as readonly [PyramidRow, PyramidRow, PyramidRow];

describe('pyramid geometry', (): void => {
    it('runs every edge from the apex to its base corner, rounded to two decimals', (): void => {
        expect(pyramidPoint('left', 0)).toEqual({ x: 540, y: 20 });
        expect(pyramidPoint('left', 0.5)).toEqual({ x: 400, y: 178.2 });
        expect(pyramidPoint('right', 1)).toEqual({ x: 820, y: 319.6 });
        expect(pyramidPoint('front', 0.34)).toEqual({ x: 530.48, y: 146.62 });
    });

    it('draws the top row as a triangle and every other row as a quadrilateral', (): void => {
        expect(rowFacePoints('discipline', APEX_ROW)).toBe('540,20 530.48,146.62 444.8,127.58');
        expect(rowFacePoints('ai', SECOND_ROW).split(' ')).toHaveLength(4);
    });

    it('crosses both faces with a divider', (): void => {
        expect(dividerPoints(1)).toBe('260,336.4 512,392.4 820,319.6');
    });

    it('measures and places text along a face', (): void => {
        expect(facePoint('ai', 1, 0.5)).toEqual({ x: 666, y: 356 });
        expect(faceWidth('discipline', 1)).toBe(258.15);
        expect(faceTextTransform('ai', 1, 0)).toBe('matrix(0.9732,-0.23,0,1,512,392.4)');
        expect(baselineOffset(20)).toBe(7);
        expect(textWidth('abc', 10)).toBe(18);
    });

    it('places one item per row and leaves out what does not fit', (): void => {
        expect(placeOnRows(['a', 'b']).map(({ index, item }) => [index, item])).toEqual([[0, 'a'], [1, 'b']]);
        expect(placeOnRows(['a', 'b', 'c', 'd', 'e', 'f', 'g']).map(({ item }) => item)).toEqual(['a', 'b', 'c', 'd', 'e', 'f']);
    });

    it('stacks at most two headline lines on the apex', (): void => {
        expect(apexHeadlineLines(['IA', 'nativa', 'extra']).map(line => line.text)).toEqual(['IA', 'nativa']);
        expect(apexHeadlineLines(['IA'])).toEqual([{ position: 0.205, text: 'IA' }]);
    });

    it('groups consecutive rows of a level and divides the rows that share one', (): void => {
        const rows = [{ level: 'alcance', row: APEX_ROW }, { level: 'aplicación', row: SECOND_ROW }, {
            level: 'aplicación',
            row: THIRD_ROW
        }];

        expect(levelSpans(rows)).toEqual([{ level: 'alcance', position: 0.17 }, { level: 'aplicación', position: 0.505 }]);
        expect(levelSpans([])).toEqual([]);
        expect(sameLevelDividers(rows)).toEqual([0.505]);
    });
});
