export const PYRAMID_WIDTH: number = 1080;

export const PYRAMID_HEIGHT: number = 404;

export const CHARACTER_WIDTH_RATIO: number = 0.6;

export type PyramidEdge = 'front' | 'left' | 'right';

export type PyramidFace = 'ai' | 'discipline';
export type CardSide = 'left' | 'right';

export interface PyramidPoint {
    readonly x: number;
    readonly y: number;
}

export interface PyramidRow {
    readonly end: number;
    readonly headlineSize: number;
    readonly labelSize: number;
    readonly start: number;
    readonly text: number;
}

export interface LevelSpan {
    readonly level: string;
    readonly position: number;
}

export interface PlacedItem<T> {
    readonly index: number;
    readonly item: T;
    readonly row: PyramidRow;
}

export interface RowLevel {
    readonly level: string;
    readonly row: PyramidRow;
}

export interface ApexLine {
    readonly position: number;
    readonly text: string;
}

interface LevelGroup {
    readonly end: number;
    readonly level: string;
    readonly start: number;
}

const APEX: PyramidPoint = { x: 540, y: 20 };

const CORNERS: Readonly<Record<PyramidEdge, PyramidPoint>> = {
    front: { x: 512, y: 392.4 },
    left: { x: 260, y: 336.4 },
    right: { x: 820, y: 319.6 }
};

export const PYRAMID_ROWS: readonly PyramidRow[] = [
    { end: 0.34, headlineSize: 14, labelSize: 17, start: 0, text: 0.25 },
    { end: 0.505, headlineSize: 12, labelSize: 17, start: 0.34, text: 0.45 },
    { end: 0.67, headlineSize: 12, labelSize: 17, start: 0.505, text: 0.6 },
    { end: 0.78, headlineSize: 12, labelSize: 19, start: 0.67, text: 0.725 },
    { end: 0.89, headlineSize: 14, labelSize: 19, start: 0.78, text: 0.835 },
    { end: 1, headlineSize: 14, labelSize: 19, start: 0.89, text: 0.945 }
];

export const APEX_HEADLINE_POSITIONS: readonly number[] = [0.205, 0.285];

export const HEADLINE_END: number = 0.94;

export const HEADLINE_START: number = 0.06;

export const LABEL_START: number = 0.1;

function round(value: number, decimals: number): number {
    const factor: number = 10 ** decimals;

    return Math.round(value * factor) / factor;
}

export function pyramidPoint(edge: PyramidEdge, position: number): PyramidPoint {
    const corner: PyramidPoint = CORNERS[edge];

    return { x: round(APEX.x + (corner.x - APEX.x) * position, 2), y: round(APEX.y + (corner.y - APEX.y) * position, 2) };
}

function faceEdges(face: PyramidFace): readonly [PyramidEdge, PyramidEdge] {
    return face === 'discipline' ? ['left', 'front'] : ['front', 'right'];
}

function formatPoints(points: readonly PyramidPoint[]): string {
    return points.map((point: PyramidPoint): string => `${point.x},${point.y}`).join(' ');
}

export function rowFacePoints(face: PyramidFace, row: PyramidRow): string {
    const [near, far]: readonly [PyramidEdge, PyramidEdge] = faceEdges(face);
    const bottom: readonly PyramidPoint[] = [pyramidPoint(far, row.end), pyramidPoint(near, row.end)];

    return row.start === 0
        ? formatPoints([APEX, ...bottom])
        : formatPoints([pyramidPoint(near, row.start), pyramidPoint(far, row.start), ...bottom]);
}

export function dividerPoints(position: number): string {
    return formatPoints([pyramidPoint('left', position), pyramidPoint('front', position), pyramidPoint('right', position)]);
}

export function facePoint(face: PyramidFace, position: number, along: number): PyramidPoint {
    const [near, far]: readonly [PyramidEdge, PyramidEdge] = faceEdges(face);
    const start: PyramidPoint = pyramidPoint(near, position);
    const end: PyramidPoint = pyramidPoint(far, position);

    return { x: round(start.x + (end.x - start.x) * along, 2), y: round(start.y + (end.y - start.y) * along, 2) };
}

export function faceWidth(face: PyramidFace, position: number): number {
    const [near, far]: readonly [PyramidEdge, PyramidEdge] = faceEdges(face);
    const start: PyramidPoint = pyramidPoint(near, position);
    const end: PyramidPoint = pyramidPoint(far, position);

    return round(Math.hypot(end.x - start.x, end.y - start.y), 2);
}

export function faceTextTransform(face: PyramidFace, position: number, along: number): string {
    const [near, far]: readonly [PyramidEdge, PyramidEdge] = faceEdges(face);
    const width: number = Math.hypot(CORNERS[far].x - CORNERS[near].x, CORNERS[far].y - CORNERS[near].y);
    const directionX: number = round((CORNERS[far].x - CORNERS[near].x) / width, 4);
    const directionY: number = round((CORNERS[far].y - CORNERS[near].y) / width, 4);
    const origin: PyramidPoint = facePoint(face, position, along);

    return `matrix(${directionX},${directionY},0,1,${origin.x},${origin.y})`;
}

export function baselineOffset(fontSize: number): number {
    return round(fontSize * 0.35, 2);
}

export function textWidth(text: string, fontSize: number): number {
    return round(text.length * fontSize * CHARACTER_WIDTH_RATIO, 2);
}

export function placeOnRows<T>(items: readonly T[]): readonly PlacedItem<T>[] {
    return PYRAMID_ROWS.flatMap((row: PyramidRow, index: number): PlacedItem<T>[] => {
        const item: T | undefined = items[index];

        return item === undefined ? [] : [{ index, item, row }];
    });
}

export function apexHeadlineLines(lines: readonly string[]): readonly ApexLine[] {
    return APEX_HEADLINE_POSITIONS.flatMap((position: number, index: number): ApexLine[] => {
        const text: string | undefined = lines[index];

        return text === undefined ? [] : [{ position, text }];
    });
}

function toSpan(group: LevelGroup): LevelSpan {
    return { level: group.level, position: round((group.start + group.end) / 2, 4) };
}

export function levelSpans(rows: readonly RowLevel[]): readonly LevelSpan[] {
    const groups: readonly LevelGroup[] = rows.reduce((found: readonly LevelGroup[], { level, row }: RowLevel): readonly LevelGroup[] => {
        const last: LevelGroup | undefined = found.at(-1);

        return last !== undefined && last.level === level
            ? [...found.slice(0, -1), { ...last, end: row.end }]
            : [...found, { end: row.end, level, start: row.start }];
    }, []);

    return groups.map(toSpan);
}

export function sameLevelDividers(rows: readonly RowLevel[]): readonly number[] {
    const dividers: number[] = [];
    let previous: string | null = null;

    for (const { level, row } of rows) {
        if (level === previous) dividers.push(row.start);
        previous = level;
    }

    return dividers;
}

export interface CardBox {
    readonly anchor: PyramidPoint;
    readonly height: number;
    readonly leader: string;
    readonly width: number;
    readonly x: number;
    readonly y: number;
}

export function cardBox(side: CardSide, row: PyramidRow, height: number, headerHeight: number): CardBox {
    const anchor: PyramidPoint = pyramidPoint(side, (row.start + row.end) / 2);
    const right: boolean = side === 'right';
    const width: number = right ? 262 : 230;
    const x: number = right ? PYRAMID_WIDTH - 8 - width : 8;
    const y: number = round(Math.max(6, Math.min(anchor.y - height / 2, PYRAMID_HEIGHT - height - 6)), 2);
    const edge: number = right ? x : x + width;
    const elbow: number = right ? edge - 16 : edge + 20;
    const leaderY: number = round(Math.max(y + headerHeight + 14, Math.min(anchor.y, y + height - 14)), 2);
    const leader: string = formatPoints([anchor, { x: elbow, y: leaderY }, { x: edge, y: leaderY }]);

    return { anchor, height, leader, width, x, y };
}
