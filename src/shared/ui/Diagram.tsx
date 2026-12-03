import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';
import type { DiagramGroup } from '@shared/diagram/DiagramDefinition';
import type { DiagramLabel } from '@shared/diagram/DiagramDefinition';
import type { DiagramLegendEntry } from '@shared/diagram/DiagramDefinition';
import type { DiagramNode } from '@shared/diagram/DiagramDefinition';
import type { DiagramPath } from '@shared/diagram/DiagramDefinition';
import type { DiagramPoint } from '@shared/diagram/DiagramDefinition';
import type { DiagramBox } from '@shared/diagram/DiagramDefinition';
import type { DiagramArrowShape } from '@shared/diagram/diagramGeometry';
import type { DiagramTextLine } from '@shared/diagram/diagramGeometry';
import { arrowShape } from '@shared/diagram/diagramGeometry';
import { groupLabelPoint } from '@shared/diagram/diagramGeometry';
import { nodeTextLines } from '@shared/diagram/diagramGeometry';
import { pathPoints } from '@shared/diagram/diagramGeometry';
import { stackedBoxes } from '@shared/diagram/diagramGeometry';
import type { ReactElement } from 'react';

interface DiagramProps {
    readonly definition: DiagramDefinition;
}

function pathClass(path: DiagramPath, block: string): string {
    return path.dashed === true ? `${block} ${block}--dashed` : block;
}

function renderGroup(group: DiagramGroup, index: number): ReactElement {
    const [x, y]: DiagramPoint = groupLabelPoint(group);

    return (
        <g key={index}>
            <rect className='fc-diagram__group' height={group.height} width={group.width} x={group.x} y={group.y} />
            <text className='fc-diagram__group-label' x={x} y={y}>{group.label}</text>
        </g>
    );
}

function renderLine(line: DiagramPath, index: number): ReactElement {
    return <polyline className={pathClass(line, 'fc-diagram__line')} key={index} points={pathPoints(line.points)} />;
}

function renderNode(node: DiagramNode, index: number): ReactElement {
    const filled: boolean = node.stroke === 'filled';

    return (
        <g key={index}>
            {stackedBoxes(node).map((box: DiagramBox, copy: number): ReactElement => (
                <rect
                    className={`fc-diagram__node fc-diagram__node--${node.stroke}`}
                    height={box.height}
                    key={copy}
                    width={box.width}
                    x={box.x}
                    y={box.y}
                />
            ))}
            {nodeTextLines(node).map((line: DiagramTextLine, row: number): ReactElement => (
                <text
                    className={`fc-diagram__${line.kind}${filled ? ` fc-diagram__${line.kind}--on-fill` : ''}`}
                    key={row}
                    textAnchor={line.anchor}
                    x={line.x}
                    y={line.y}
                >
                    {line.text}
                </text>
            ))}
        </g>
    );
}

function renderArrow(arrow: DiagramPath, index: number): ReactElement {
    const shape: DiagramArrowShape = arrowShape(arrow.points);

    return (
        <g key={index}>
            <polyline className={pathClass(arrow, 'fc-diagram__arrow')} points={shape.line} />
            <polygon className='fc-diagram__arrow-head' points={shape.head} />
        </g>
    );
}

function renderLabel(label: DiagramLabel, index: number): ReactElement {
    return (
        <text
            className={`fc-diagram__label fc-diagram__label--${label.kind ?? 'note'}`}
            key={index}
            textAnchor={label.anchor ?? 'start'}
            x={label.x}
            y={label.y}
        >
            {label.text}
        </text>
    );
}

function renderLegendEntry(entry: DiagramLegendEntry): ReactElement {
    return (
        <li className='fc-diagram__legend-item' key={entry.label}>
            <span aria-hidden='true' className={`fc-diagram__swatch fc-diagram__swatch--${entry.stroke}`} />
            {entry.label}
        </li>
    );
}

export function Diagram({ definition }: DiagramProps): ReactElement {
    return (
        <figure className='fc-diagram'>
            <div className='fc-diagram__frame' tabIndex={0}>
                <svg className='fc-diagram__canvas' role='img' viewBox={`0 0 ${definition.width} ${definition.height}`}>
                    <title>{definition.title}</title>
                    <desc>{definition.description}</desc>
                    <g aria-hidden='true'>
                        {(definition.groups ?? []).map(renderGroup)}
                        {(definition.lines ?? []).map(renderLine)}
                        {definition.nodes.map(renderNode)}
                        {definition.arrows.map(renderArrow)}
                        {(definition.labels ?? []).map(renderLabel)}
                    </g>
                </svg>
            </div>
            {definition.legend === undefined ? null : <ul className='fc-diagram__legend'>{definition.legend.map(renderLegendEntry)}</ul>}
            <figcaption className='fc-diagram__caption'>{definition.caption}</figcaption>
        </figure>
    );
}
