import type { DiagramAnchor } from '@shared/diagram/DiagramDefinition';
import type { DiagramBox } from '@shared/diagram/DiagramDefinition';
import type { DiagramNode } from '@shared/diagram/DiagramDefinition';
import type { DiagramPoint } from '@shared/diagram/DiagramDefinition';

export const DIAGRAM_TITLE_SIZE: number = 14;

export const DIAGRAM_TEXT_SIZE: number = 12;

export const DIAGRAM_CHARACTER_WIDTH: number = 0.6;

export const DIAGRAM_NODE_PADDING: number = 10;

export const DIAGRAM_STACK_OFFSET: number = 6;

const TITLE_LINE_HEIGHT: number = 20;

const TEXT_LINE_HEIGHT: number = 18;

const TITLE_ASCENT: number = 15;

const TEXT_ASCENT: number = 13;

const TOP_INSET: number = 12;

const GROUP_LABEL_INSET: number = 16;

const GROUP_LABEL_BASELINE: number = 22;

const ARROW_HEAD_LENGTH: number = 8;

const ARROW_HEAD_HALF_WIDTH: number = 4;

export type DiagramTextKind = 'text' | 'title';

export interface DiagramTextLine {
    readonly anchor: DiagramAnchor;
    readonly kind: DiagramTextKind;
    readonly text: string;
    readonly x: number;
    readonly y: number;
}

export interface DiagramArrowShape {
    readonly head: string;
    readonly line: string;
}

function roundCoordinate(value: number): number {
    return Math.round(value * 100) / 100;
}

export function diagramTextWidth(text: string, kind: DiagramTextKind): number {
    const size: number = kind === 'title' ? DIAGRAM_TITLE_SIZE : DIAGRAM_TEXT_SIZE;

    return Array.from(text).length * size * DIAGRAM_CHARACTER_WIDTH;
}

export function nodeTextLines(node: DiagramNode): readonly DiagramTextLine[] {
    const lines: readonly string[] = node.lines ?? [];
    const blockHeight: number = TITLE_LINE_HEIGHT + TEXT_LINE_HEIGHT * lines.length;
    const top: number = node.place === 'top' ? node.y + TOP_INSET : node.y + (node.height - blockHeight) / 2;
    const anchor: DiagramAnchor = node.align === 'start' ? 'start' : 'middle';
    const x: number = roundCoordinate(anchor === 'start' ? node.x + DIAGRAM_NODE_PADDING : node.x + node.width / 2);
    const title: DiagramTextLine = { anchor, kind: 'title', text: node.title, x, y: roundCoordinate(top + TITLE_ASCENT) };

    return [
        title,
        ...lines.map((text: string, index: number): DiagramTextLine => ({
            anchor,
            kind: 'text',
            text,
            x,
            y: roundCoordinate(top + TITLE_LINE_HEIGHT + TEXT_LINE_HEIGHT * index + TEXT_ASCENT)
        }))
    ];
}

export function stackedBoxes(node: DiagramNode): readonly DiagramBox[] {
    const copies: number = node.stack ?? 0;

    return Array.from({ length: copies + 1 }, (_: unknown, index: number): DiagramBox => {
        const offset: number = DIAGRAM_STACK_OFFSET * (copies - index);

        return { height: node.height, width: node.width, x: node.x + offset, y: node.y + offset };
    });
}

export function groupLabelPoint(group: DiagramBox): DiagramPoint {
    return [group.x + GROUP_LABEL_INSET, group.y + GROUP_LABEL_BASELINE];
}

export function pathPoints(points: readonly DiagramPoint[]): string {
    return points.map(([x, y]: DiagramPoint): string => `${roundCoordinate(x)},${roundCoordinate(y)}`).join(' ');
}

export function arrowShape(points: readonly DiagramPoint[]): DiagramArrowShape {
    if (points.length < 2) {
        throw new Error('An arrow needs at least two points.');
    }

    const [tipX, tipY] = points[points.length - 1] as DiagramPoint;
    const [fromX, fromY] = points[points.length - 2] as DiagramPoint;
    const length: number = Math.hypot(tipX - fromX, tipY - fromY);
    const unitX: number = (tipX - fromX) / length;
    const unitY: number = (tipY - fromY) / length;
    const baseX: number = tipX - unitX * ARROW_HEAD_LENGTH;
    const baseY: number = tipY - unitY * ARROW_HEAD_LENGTH;
    const head: readonly DiagramPoint[] = [[tipX, tipY], [baseX - unitY * ARROW_HEAD_HALF_WIDTH, baseY + unitX * ARROW_HEAD_HALF_WIDTH], [
        baseX + unitY * ARROW_HEAD_HALF_WIDTH,
        baseY - unitX * ARROW_HEAD_HALF_WIDTH
    ]];

    return { head: pathPoints(head), line: pathPoints([...points.slice(0, -1), [baseX, baseY]]) };
}
