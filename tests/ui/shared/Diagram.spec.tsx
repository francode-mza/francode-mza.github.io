import type { DiagramDefinition } from '@shared/diagram/DiagramDefinition';
import { Diagram } from '@shared/ui/Diagram';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

const DEFINITION: DiagramDefinition = {
    arrows: [{ points: [[110, 40], [150, 40]] }, { dashed: true, points: [[150, 60], [110, 60]] }],
    caption: 'La persona pide y el núcleo responde.',
    description: 'Una persona y un núcleo que intercambian dos mensajes.',
    groups: [{ height: 100, label: 'Sistema', width: 120, x: 140, y: 0 }],
    height: 120,
    labels: [{ text: 'pide', x: 112, y: 34 }, { anchor: 'end', kind: 'heading', text: 'Intercambio', x: 260, y: 116 }],
    legend: [{ label: 'la persona decide', stroke: 'bold' }, { label: 'resultado', stroke: 'filled' }],
    lines: [{ dashed: true, points: [[55, 70], [55, 110]] }, { points: [[0, 115], [100, 115]] }],
    nodes: [{ height: 60, lines: ['pide'], stroke: 'bold', title: 'Persona', width: 100, x: 5, y: 10 }, {
        height: 40,
        stroke: 'filled',
        title: 'Núcleo',
        width: 90,
        x: 155,
        y: 30
    }],
    title: 'Pedido y respuesta',
    width: 270
};

describe('a diagram', (): void => {
    it('is an image named by its title and carries its description', (): void => {
        render(<Diagram definition={DEFINITION} />);

        const image: HTMLElement = screen.getByRole('img', { name: 'Pedido y respuesta' });

        expect(image.querySelector('desc')?.textContent).toBe('Una persona y un núcleo que intercambian dos mensajes.');
        expect(image).toHaveAttribute('viewBox', '0 0 270 120');
        expect(screen.getByText('La persona pide y el núcleo responde.').tagName).toBe('FIGCAPTION');
    });

    it('lists the meaning of each stroke in a legend', (): void => {
        render(<Diagram definition={DEFINITION} />);

        expect(screen.getAllByRole('listitem').map((item: HTMLElement): string => item.textContent)).toEqual([
            'la persona decide',
            'resultado'
        ]);
    });

    it('draws each stroke, path and label with its own class', (): void => {
        const { container } = render(<Diagram definition={DEFINITION} />);

        expect(container.querySelectorAll('.fc-diagram__node--bold')).toHaveLength(1);
        expect(container.querySelector('.fc-diagram__title--on-fill')?.textContent).toBe('Núcleo');
        expect(container.querySelectorAll('.fc-diagram__arrow--dashed')).toHaveLength(1);
        expect(container.querySelectorAll('.fc-diagram__arrow-head')).toHaveLength(2);
        expect(container.querySelectorAll('.fc-diagram__line--dashed')).toHaveLength(1);
        expect(container.querySelector('.fc-diagram__group-label')?.textContent).toBe('Sistema');
        expect(container.querySelector('.fc-diagram__label--note')).toHaveAttribute('text-anchor', 'start');
        expect(container.querySelector('.fc-diagram__label--heading')).toHaveAttribute('text-anchor', 'end');
    });

    it('lets the keyboard reach the frame, which scrolls on narrow screens', (): void => {
        const { container } = render(<Diagram definition={DEFINITION} />);

        expect(container.querySelector('.fc-diagram__frame')).toHaveAttribute('tabindex', '0');
    });

    it('draws no legend when the definition has none', (): void => {
        const { arrows, caption, description, height, nodes, title, width } = DEFINITION;

        render(<Diagram definition={{ arrows, caption, description, height, nodes, title, width }} />);

        expect(screen.queryByRole('list')).not.toBeInTheDocument();
        expect(screen.getByRole('img', { name: 'Pedido y respuesta' })).toBeInTheDocument();
    });
});
