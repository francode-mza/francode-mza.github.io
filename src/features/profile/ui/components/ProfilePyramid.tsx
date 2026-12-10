import type { PyramidFacet } from '@features/profile/domain/entities/PyramidFacet';
import type { ApexLine } from '@features/profile/domain/policies/pyramidGeometry';
import type { CardBox } from '@features/profile/domain/policies/pyramidGeometry';
import type { CardSide } from '@features/profile/domain/policies/pyramidGeometry';
import type { LevelSpan } from '@features/profile/domain/policies/pyramidGeometry';
import type { PlacedItem } from '@features/profile/domain/policies/pyramidGeometry';
import type { PyramidPoint } from '@features/profile/domain/policies/pyramidGeometry';
import type { PyramidRow } from '@features/profile/domain/policies/pyramidGeometry';
import { apexHeadlineLines } from '@features/profile/domain/policies/pyramidGeometry';
import { baselineOffset } from '@features/profile/domain/policies/pyramidGeometry';
import { cardBox } from '@features/profile/domain/policies/pyramidGeometry';
import { dividerPoints } from '@features/profile/domain/policies/pyramidGeometry';
import { faceTextTransform } from '@features/profile/domain/policies/pyramidGeometry';
import { faceWidth } from '@features/profile/domain/policies/pyramidGeometry';
import { HEADLINE_INSET } from '@features/profile/domain/policies/pyramidGeometry';
import { LABEL_START } from '@features/profile/domain/policies/pyramidGeometry';
import { levelSpans } from '@features/profile/domain/policies/pyramidGeometry';
import { placeOnRows } from '@features/profile/domain/policies/pyramidGeometry';
import { PYRAMID_HEIGHT } from '@features/profile/domain/policies/pyramidGeometry';
import { PYRAMID_WIDTH } from '@features/profile/domain/policies/pyramidGeometry';
import { pyramidPoint } from '@features/profile/domain/policies/pyramidGeometry';
import { rowFacePoints } from '@features/profile/domain/policies/pyramidGeometry';
import { sameLevelDividers } from '@features/profile/domain/policies/pyramidGeometry';
import { textWidth } from '@features/profile/domain/policies/pyramidGeometry';
import { useMediaQuery } from '@features/profile/ui/hooks/useMediaQuery';
import { prefersReducedMotion } from '@shared/motion/prefersReducedMotion';
import type { KeyboardEvent } from 'react';
import type { ReactElement } from 'react';
import type { ReactNode } from 'react';
import type { RefObject } from 'react';
import { useEffect } from 'react';
import { useRef } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

interface ProfilePyramidProps {
    readonly facets: readonly PyramidFacet[];
}

type RowText = 'apex' | 'headline' | 'label';

function textClass(kind: RowText, isOpen: boolean): string {
    return isOpen ? `fc-pyramid__${kind} fc-pyramid__${kind}--selected` : `fc-pyramid__${kind}`;
}

const LEVEL_LABEL_GAP: number = 18;

const DETAIL_ID: string = 'piramide-detalle';

export const COMPACT_PYRAMID_QUERY: string = '(max-width: 859px)';

function isActivationKey(key: string): boolean {
    return key === 'Enter' || key === ' ';
}

interface PyramidCardProps {
    readonly box: CardBox;
    readonly children: ReactNode;
    readonly label: string;
    readonly side: CardSide;
}

function PyramidCard({ box, children, label, side }: PyramidCardProps): ReactElement {
    return (
        <g aria-label={label} role='group'>
            <polyline aria-hidden='true' className={'fc-pyramid__leader fc-pyramid__leader--' + side} points={box.leader} />
            <rect
                aria-hidden='true'
                className={'fc-pyramid__marker fc-pyramid__marker--' + side}
                height={6}
                width={6}
                x={box.anchor.x - 3}
                y={box.anchor.y - 3}
            />
            <foreignObject className='fc-pyramid__card-frame' height={box.height} width={box.width} x={box.x} y={box.y}>
                <div className='fc-pyramid__detail-panel'>{children}</div>
            </foreignObject>
        </g>
    );
}

interface PyramidDetailProps {
    readonly facet: PyramidFacet;
    readonly onClose: () => void;
    readonly row: PyramidRow;
}

interface PyramidTagsProps {
    readonly label: string;
    readonly tags: readonly string[];
}

function PyramidTags({ label, tags }: PyramidTagsProps): ReactElement {
    return (
        <ul aria-label={label} className='fc-pyramid__tags' role='list'>
            {tags.map((tag: string): ReactElement => <li className='fc-pyramid__tag' key={tag}>{tag}</li>)}
        </ul>
    );
}

const CARD_HEADER_HEIGHT: number = 32;

function estimateListLines(items: readonly string[], width: number): number {
    return items.reduce((lines: number, item: string): number => lines + Math.ceil(textWidth(item, 13) / width), 0);
}

function estimateTagsWidth(tags: readonly string[]): number {
    return textWidth(tags.join(''), 12) + 17 * tags.length - 5;
}

interface FacetContentProps {
    readonly facet: PyramidFacet;
}

interface CloseButtonProps {
    readonly onClose: () => void;
}

function CloseButton({ onClose }: CloseButtonProps): ReactElement {
    return <button aria-label='Cerrar el detalle' className='fc-pyramid__close' onClick={onClose} type='button'>[x]</button>;
}

function DisciplineTitle({ facet }: FacetContentProps): ReactElement {
    return <h3 className='fc-pyramid__detail-title'>{facet.title}</h3>;
}

function AiTitle({ facet }: FacetContentProps): ReactElement {
    return <h3 className='fc-pyramid__detail-title fc-pyramid__detail-title--ai'>{facet.aiTitle ?? 'Con IA'}</h3>;
}

function DisciplineBody({ facet }: FacetContentProps): ReactElement {
    const { disciplineNote, disciplineTags: tags } = facet;

    return (
        <>
            <div className='fc-pyramid__card'>
                <div className='fc-pyramid__tag-group'>
                    <p className='fc-pyramid__tag-label'>{tags.label}:</p>
                    <PyramidTags label={tags.label} tags={tags.tags} />
                </div>
                <ul className='fc-pyramid__items'>{facet.subsections.map((item: string): ReactElement => <li key={item}>{item}</li>)}</ul>
            </div>
            {disciplineNote !== undefined && (
                <p className='fc-pyramid__note'>
                    <Link to={disciplineNote.to}>{disciplineNote.label}</Link>
                </p>
            )}
        </>
    );
}

function AiBody({ facet }: FacetContentProps): ReactElement {
    return (
        <div className='fc-pyramid__card fc-pyramid__card--ai'>
            <PyramidTags label='Temas de IA' tags={facet.aiTags} />
            <ul className='fc-pyramid__items'>
                {facet.practices.map((practice: string): ReactElement => <li key={practice}>{practice}</li>)}
            </ul>
        </div>
    );
}

interface PyramidStackProps {
    readonly facet: PyramidFacet;
    readonly onClose: () => void;
    readonly ref: RefObject<HTMLDivElement | null>;
}

function PyramidStack({ facet, onClose, ref }: PyramidStackProps): ReactElement {
    return (
        <div className='fc-pyramid__stack' id={DETAIL_ID} ref={ref}>
            <div aria-label={facet.title + ': disciplina'} className='fc-pyramid__detail-panel' role='group'>
                <div className='fc-pyramid__card-header'>
                    <DisciplineTitle facet={facet} />
                    <CloseButton onClose={onClose} />
                </div>
                <DisciplineBody facet={facet} />
            </div>
            <div aria-label={facet.title + ': con IA'} className='fc-pyramid__detail-panel' role='group'>
                <div className='fc-pyramid__card-header'>
                    <AiTitle facet={facet} />
                </div>
                <AiBody facet={facet} />
            </div>
        </div>
    );
}

function PyramidDetail({ facet, onClose, row }: PyramidDetailProps): ReactElement {
    const { disciplineNote, disciplineTags: tags } = facet;
    const disciplineLines: number = estimateListLines(facet.subsections, 188);
    const extraLabelLines: number = estimateListLines([tags.label], 202) - 1;
    const extraTagRows: number = Math.max(0, Math.ceil(estimateTagsWidth(tags.tags) / 202) - 1);
    const noteHeight: number = disciplineNote === undefined ? 0 : 8 + 17 * Math.ceil(textWidth(disciplineNote.label, 12) / 188);
    const leftHeight: number = Math.max(164 + 20 * facet.subsections.length, 135 + 18 * disciplineLines) + 21 * extraLabelLines
        + 28 * extraTagRows + noteHeight;
    const aiTagWidth: number = estimateTagsWidth(facet.aiTags);
    const practiceLines: number = estimateListLines(facet.practices, 215);
    const rightHeight: number = (aiTagWidth > 234 ? 115 : 79) + Math.max(33 * facet.practices.length, 18 * practiceLines);

    return (
        <g id={DETAIL_ID}>
            <PyramidCard box={cardBox('left', row, leftHeight, CARD_HEADER_HEIGHT)} label={facet.title + ': disciplina'} side='left'>
                <div className='fc-pyramid__card-header'>
                    <DisciplineTitle facet={facet} />
                </div>
                <DisciplineBody facet={facet} />
            </PyramidCard>
            <PyramidCard box={cardBox('right', row, rightHeight, CARD_HEADER_HEIGHT)} label={facet.title + ': con IA'} side='right'>
                <div className='fc-pyramid__card-header'>
                    <AiTitle facet={facet} />
                    <CloseButton onClose={onClose} />
                </div>
                <AiBody facet={facet} />
            </PyramidCard>
        </g>
    );
}

export function ProfilePyramid({ facets }: ProfilePyramidProps): ReactElement {
    const chart = useRef<SVGSVGElement>(null);
    const stack = useRef<HTMLDivElement>(null);
    const compact: boolean = useMediaQuery(COMPACT_PYRAMID_QUERY);
    const [selected, setSelected] = useState<number | null>(null);
    const placed: readonly PlacedItem<PyramidFacet>[] = placeOnRows(facets);
    const rowLevels = placed.map((placement: PlacedItem<PyramidFacet>) => ({ level: placement.item.level, row: placement.row }));
    const open: PlacedItem<PyramidFacet> | undefined = placed.find((placement: PlacedItem<PyramidFacet>): boolean =>
        placement.index === selected
    );

    useEffect((): void => {
        if (compact && selected !== null) {
            stack.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        }
    }, [compact, selected]);

    function toggle(index: number): void {
        setSelected((current: number | null): number | null => current === index ? null : index);
    }

    function closeDetail(): void {
        chart.current?.querySelector<SVGGElement>('[aria-expanded="true"]')?.focus();
        setSelected(null);
    }

    function handleRowKey(event: KeyboardEvent<SVGGElement>, index: number): void {
        if (event.key === 'Escape') {
            setSelected(null);
        } else if (isActivationKey(event.key)) {
            event.preventDefault();
            toggle(index);
        }
    }

    return (
        <>
            <div className='fc-pyramid__frame'>
                <svg
                    aria-label='Pirámide de perfil: cada faceta con su disciplina y su práctica con IA'
                    className='fc-pyramid__chart'
                    ref={chart}
                    role='group'
                    viewBox={`0 0 ${PYRAMID_WIDTH} ${PYRAMID_HEIGHT}`}
                >
                    {placed.map(({ index, item: facet, row }: PlacedItem<PyramidFacet>): ReactElement => {
                        const isOpen: boolean = index === selected;
                        const isApex: boolean = row.start === 0;
                        const isShaded: boolean = placed.some((other: PlacedItem<PyramidFacet>): boolean =>
                            other.index === index - 1 && other.item.level === facet.level
                        );
                        const tone: string = isOpen ? 'selected' : isShaded ? 'shaded' : 'plain';

                        return (
                            <g
                                aria-controls={isOpen ? DETAIL_ID : undefined}
                                aria-expanded={isOpen}
                                aria-label={`${facet.title}: ${facet.headline.join(' ')}`}
                                className={isOpen ? 'fc-pyramid__row fc-pyramid__row--selected' : 'fc-pyramid__row'}
                                key={facet.slug}
                                onClick={(): void => toggle(index)}
                                onKeyDown={(event: KeyboardEvent<SVGGElement>): void => handleRowKey(event, index)}
                                role='button'
                                tabIndex={0}
                            >
                                <polygon
                                    className={`fc-pyramid__face fc-pyramid__face--discipline-${tone}`}
                                    points={rowFacePoints('discipline', row)}
                                />
                                <polygon className={`fc-pyramid__face fc-pyramid__face--ai-${tone}`} points={rowFacePoints('ai', row)} />
                                <text
                                    className={textClass(isApex ? 'apex' : 'label', isOpen)}
                                    dominantBaseline={isApex ? undefined : 'central'}
                                    fontSize={row.labelSize}
                                    fontWeight={isApex ? 700 : undefined}
                                    textAnchor={isApex ? 'middle' : 'start'}
                                    transform={faceTextTransform('discipline', row.text, isApex ? 0.5 : LABEL_START)}
                                    y={isApex ? baselineOffset(row.labelSize) : 0}
                                >
                                    {isApex ? facet.title : `› ${facet.title}`}
                                </text>
                                {isApex
                                    ? apexHeadlineLines(facet.headline).map((line: ApexLine): ReactElement => (
                                        <text
                                            className={textClass('apex', isOpen)}
                                            fontSize={row.headlineSize}
                                            fontWeight={700}
                                            key={line.text}
                                            textAnchor='middle'
                                            transform={faceTextTransform('ai', line.position, 0.5)}
                                            y={baselineOffset(row.headlineSize)}
                                        >
                                            {line.text}
                                        </text>
                                    ))
                                    : (
                                        <text
                                            className={textClass('headline', isOpen)}
                                            dominantBaseline='central'
                                            fontSize={row.headlineSize}
                                            textAnchor='start'
                                            transform={faceTextTransform('ai', row.text, HEADLINE_INSET / faceWidth('ai', row.text))}
                                        >
                                            {facet.headline.join(' ')}
                                        </text>
                                    )}
                            </g>
                        );
                    })}
                    {sameLevelDividers(rowLevels).map((position: number): ReactElement => (
                        <polyline className='fc-pyramid__divider' key={position} points={dividerPoints(position)} />
                    ))}
                    {open === undefined && levelSpans(rowLevels).map((span: LevelSpan): ReactElement => {
                        const edge: PyramidPoint = pyramidPoint('left', span.position);

                        return (
                            <text
                                className='fc-pyramid__level'
                                fontSize={12}
                                key={span.level}
                                textAnchor='end'
                                x={edge.x - LEVEL_LABEL_GAP}
                                y={edge.y + 4}
                            >
                                {span.level}
                            </text>
                        );
                    })}
                    {open !== undefined && !compact && <PyramidDetail facet={open.item} onClose={closeDetail} row={open.row} />}
                </svg>
            </div>
            {open !== undefined && compact && <PyramidStack facet={open.item} onClose={closeDetail} ref={stack} />}
        </>
    );
}
