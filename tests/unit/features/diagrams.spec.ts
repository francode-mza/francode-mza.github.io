import type { DiagramDefinition, DiagramLabel, DiagramNode, DiagramPoint } from '@shared/diagram/DiagramDefinition';
import { DIAGRAM_NODE_PADDING, DIAGRAM_STACK_OFFSET, diagramTextWidth } from '@shared/diagram/diagramGeometry';
import { describe, expect, it } from 'vitest';

const MODULES: Record<string, Record<string, unknown>> = import.meta.glob('/src/features/*/ui/content/diagrams/**/*.ts', { eager: true });

const MINIMUM_LAST_SEGMENT: number = 16;

function isDiagram(value: unknown): value is DiagramDefinition {
    return typeof value === 'object' && value !== null && 'nodes' in value && 'arrows' in value && 'caption' in value;
}

const DIAGRAMS: readonly [string, DiagramDefinition][] = Object.entries(MODULES).flatMap(([file, exports]): [string, DiagramDefinition][] =>
    Object.values(exports).filter(isDiagram).map((diagram: DiagramDefinition): [string, DiagramDefinition] => [file, diagram])
);

function labelSpan(label: DiagramLabel): [number, number] {
    const width: number = diagramTextWidth(label.text, label.kind === 'heading' ? 'title' : 'text');
    const anchor: string = label.anchor ?? 'start';

    if (anchor === 'middle') {
        return [label.x - width / 2, label.x + width / 2];
    }

    return anchor === 'end' ? [label.x - width, label.x] : [label.x, label.x + width];
}

function nodeTextWidth(node: DiagramNode): number {
    return Math.max(
        diagramTextWidth(node.title, 'title'),
        ...(node.lines ?? []).map((line: string): number => diagramTextWidth(line, 'text'))
    );
}

describe('the diagrams of the content', (): void => {
    it('exist, one definition per module at least', (): void => {
        expect(DIAGRAMS.length).toBeGreaterThan(0);
        expect(new Set(DIAGRAMS.map(([file]: [string, DiagramDefinition]): string => file)).size).toBe(Object.keys(MODULES).length);
    });

    describe.each(DIAGRAMS)('%s', (_: string, diagram: DiagramDefinition): void => {
        const inside = ([x, y]: DiagramPoint): boolean => x >= 0 && x <= diagram.width && y >= 0 && y <= diagram.height;

        it('names, describes and captions the diagram', (): void => {
            expect(diagram.title.trim()).not.toBe('');
            expect(diagram.description.trim()).not.toBe('');
            expect(diagram.caption.trim()).not.toBe('');
        });

        it('fits the text of every node inside it, and every node inside the canvas', (): void => {
            for (const node of diagram.nodes) {
                const reach: number = DIAGRAM_STACK_OFFSET * (node.stack ?? 0);

                expect(nodeTextWidth(node) + 2 * DIAGRAM_NODE_PADDING, node.title).toBeLessThanOrEqual(node.width);
                expect(inside([node.x, node.y]) && inside([node.x + node.width + reach, node.y + node.height + reach]), node.title).toBe(
                    true
                );
            }
        });

        it('fits every group label inside its group', (): void => {
            for (const group of diagram.groups ?? []) {
                expect(diagramTextWidth(group.label, 'text') + 2 * DIAGRAM_NODE_PADDING, group.label).toBeLessThanOrEqual(group.width);
                expect(inside([group.x, group.y]) && inside([group.x + group.width, group.y + group.height]), group.label).toBe(true);
            }
        });

        it('keeps every free label inside the canvas', (): void => {
            for (const label of diagram.labels ?? []) {
                const [start, end] = labelSpan(label);

                expect(start >= 0 && end <= diagram.width && label.y > 0 && label.y <= diagram.height, label.text).toBe(true);
            }
        });

        it('draws arrows long enough to show their head, and every path inside the canvas', (): void => {
            for (const arrow of diagram.arrows) {
                const [from, to] = arrow.points.slice(-2) as [DiagramPoint, DiagramPoint];

                expect(Math.hypot(to[0] - from[0], to[1] - from[1])).toBeGreaterThanOrEqual(MINIMUM_LAST_SEGMENT);
            }

            for (const path of [...diagram.arrows, ...diagram.lines ?? []]) {
                expect(path.points.length).toBeGreaterThanOrEqual(2);
                expect(path.points.every(inside)).toBe(true);
            }
        });

        it('only lists in its legend strokes that its nodes use', (): void => {
            const strokes: ReadonlySet<string> = new Set(diagram.nodes.map((node: DiagramNode): string => node.stroke));

            for (const entry of diagram.legend ?? []) {
                expect(strokes).toContain(entry.stroke);
            }
        });
    });
});
