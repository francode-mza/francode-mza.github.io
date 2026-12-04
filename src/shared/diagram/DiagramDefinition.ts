export type DiagramStroke = 'bold' | 'dashed' | 'dotted' | 'filled' | 'solid';

export type DiagramPoint = readonly [number, number];

export type DiagramAnchor = 'end' | 'middle' | 'start';

export type DiagramLabelKind = 'heading' | 'note' | 'text';

export interface DiagramBox {
    readonly height: number;
    readonly width: number;
    readonly x: number;
    readonly y: number;
}

export interface DiagramNode extends DiagramBox {
    readonly align?: 'middle' | 'start';
    readonly lines?: readonly string[];
    readonly place?: 'center' | 'top';
    readonly stack?: number;
    readonly stroke: DiagramStroke;
    readonly title: string;
}

export interface DiagramGroup extends DiagramBox {
    readonly label: string;
}

export interface DiagramLabel {
    readonly anchor?: DiagramAnchor;
    readonly kind?: DiagramLabelKind;
    readonly text: string;
    readonly x: number;
    readonly y: number;
}

export interface DiagramPath {
    readonly dashed?: boolean;
    readonly points: readonly DiagramPoint[];
}

export interface DiagramLegendEntry {
    readonly label: string;
    readonly stroke: DiagramStroke;
}

export interface DiagramDefinition {
    readonly arrows: readonly DiagramPath[];
    readonly caption: string;
    readonly description: string;
    readonly groups?: readonly DiagramGroup[];
    readonly height: number;
    readonly labels?: readonly DiagramLabel[];
    readonly legend?: readonly DiagramLegendEntry[];
    readonly lines?: readonly DiagramPath[];
    readonly nodes: readonly DiagramNode[];
    readonly title: string;
    readonly width: number;
}
