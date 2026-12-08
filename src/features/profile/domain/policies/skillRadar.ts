export const SKILL_SCORE_MAX: number = 5;

export interface RadarPoint {
    readonly x: number;
    readonly y: number;
}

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
