import type { DiagramNode } from '@shared/diagram/DiagramDefinition';
import { arrowShape, DIAGRAM_NODE_PADDING, DIAGRAM_STACK_OFFSET, diagramTextWidth, groupLabelPoint, nodeTextLines, stackedBoxes } from '@shared/diagram/diagramGeometry';
import { describe, expect, it } from 'vitest';

const NODE: DiagramNode = { height: 60, lines: ['detalle'], stroke: 'solid', title: 'Título', width: 200, x: 100, y: 40 };

describe('diagram geometry', (): void => {
    it('centers the title and its lines in the node', (): void => {
        expect(nodeTextLines(NODE)).toEqual([{ anchor: 'middle', kind: 'title', text: 'Título', x: 200, y: 66 }, {
            anchor: 'middle',
            kind: 'text',
            text: 'detalle',
            x: 200,
            y: 84
        }]);
    });

    it('places a title alone in the middle of its node', (): void => {
        const { height, stroke, title, width, x, y } = NODE;

        expect(nodeTextLines({ height, stroke, title, width, x, y })).toEqual([{
            anchor: 'middle',
            kind: 'title',
            text: 'Título',
            x: 200,
            y: 75
        }]);
    });

    it('starts the text at the top left when asked to', (): void => {
        expect(nodeTextLines({ ...NODE, align: 'start', place: 'top' })).toEqual([{
            anchor: 'start',
            kind: 'title',
            text: 'Título',
            x: 100 + DIAGRAM_NODE_PADDING,
            y: 67
        }, { anchor: 'start', kind: 'text', text: 'detalle', x: 100 + DIAGRAM_NODE_PADDING, y: 85 }]);
    });

    it('draws the copies of a stacked node behind it, down and to the right', (): void => {
        expect(stackedBoxes({ ...NODE, stack: 2 }).map((box): [number, number] => [box.x, box.y])).toEqual([
            [100 + 2 * DIAGRAM_STACK_OFFSET, 40 + 2 * DIAGRAM_STACK_OFFSET],
            [100 + DIAGRAM_STACK_OFFSET, 40 + DIAGRAM_STACK_OFFSET],
            [100, 40]
        ]);
        expect(stackedBoxes(NODE)).toEqual([{ height: 60, width: 200, x: 100, y: 40 }]);
    });

    it('places the label of a group inside its top left corner', (): void => {
        expect(groupLabelPoint({ height: 100, width: 300, x: 20, y: 30 })).toEqual([36, 52]);
    });

    it('measures text as monospace, wider for titles', (): void => {
        expect(diagramTextWidth('abcde', 'text')).toBeCloseTo(36);
        expect(diagramTextWidth('abcde', 'title')).toBeCloseTo(42);
        expect(diagramTextWidth('ñá', 'text')).toBeCloseTo(14.4);
    });

    it('ends an arrow in a head that points along its last segment', (): void => {
        expect(arrowShape([[0, 0], [100, 0]])).toEqual({ head: '100,0 92,4 92,-4', line: '0,0 92,0' });
        expect(arrowShape([[0, 0], [0, 50], [-40, 50]])).toEqual({ head: '-40,50 -32,46 -32,54', line: '0,0 0,50 -32,50' });
    });

    it('refuses an arrow without two points', (): void => {
        expect((): unknown => arrowShape([[0, 0]])).toThrow('An arrow needs at least two points.');
    });
});
