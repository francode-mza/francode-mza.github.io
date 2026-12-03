export const SKILL_SCORE_MAX: number = 10;

export interface RadarPoint {
    readonly x: number;
    readonly y: number;
}

export type RadarLabelAnchor = 'end' | 'middle' | 'start';

export type RadarLabelSide = 'above' | 'below' | 'beside';

export interface RadarLabelPlacement extends RadarPoint {
    readonly anchor: RadarLabelAnchor;
    readonly side: RadarLabelSide;
}

const CENTERED_SHARE: number = 0.1;

const VERTICAL_SHARE: number = 0.5;

function roundCoordinate(value: number): number {
    return Math.round(value * 100) / 100;
}

export function radarPoint(index: number, count: number, distance: number): RadarPoint {
    const angle: number = (2 * Math.PI * index) / count - Math.PI / 2;

    return { x: roundCoordinate(distance * Math.cos(angle)), y: roundCoordinate(distance * Math.sin(angle)) };
}

export function radarPolygonPoints(distances: readonly number[]): string {
    return distances.map((distance: number, index: number): string => {
        const point: RadarPoint = radarPoint(index, distances.length, distance);

        return `${point.x},${point.y}`;
    }).join(' ');
}

function labelAnchor(x: number, distance: number): RadarLabelAnchor {
    if (Math.abs(x) < distance * CENTERED_SHARE) {
        return 'middle';
    }

    return x > 0 ? 'start' : 'end';
}

function labelSide(y: number, distance: number): RadarLabelSide {
    if (y < -distance * VERTICAL_SHARE) {
        return 'above';
    }

    return y > distance * VERTICAL_SHARE ? 'below' : 'beside';
}

export function radarLabelPlacement(index: number, count: number, distance: number): RadarLabelPlacement {
    const point: RadarPoint = radarPoint(index, count, distance);

    return { ...point, anchor: labelAnchor(point.x, distance), side: labelSide(point.y, distance) };
}
