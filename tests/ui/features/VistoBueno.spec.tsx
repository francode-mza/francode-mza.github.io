import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderRoute } from '@tests/helpers/renderRoute';
import { describe, expect, it } from 'vitest';

const COVER: string = '/proyectos/visto-bueno/';

describe('Visto Bueno', (): void => {
    it('keeps the published anchors and opens the detail pages from the cover index', async (): Promise<void> => {
        const user = userEvent.setup();
        renderRoute(`${COVER}#arquitectura`);

        const index: HTMLElement = await screen.findByRole('navigation', { name: 'Para profundizar' });
        expect(within(index).getAllByRole('link').map((link: HTMLElement): string => link.textContent)).toEqual([
            'Producto',
            'Expediente',
            'Contratos',
            'IA en el producto',
            'Arquitectura'
        ]);
        for (const slug of ['producto', 'ia-en-produccion', 'arquitectura']) {
            const item: HTMLElement | null = document.getElementById(slug);
            expect(item?.querySelector('a')).toHaveAttribute('href', `${COVER}${slug}/`);
        }
        expect(screen.getByRole('heading', { level: 2, name: 'Cómo se construye' })).toHaveAttribute('id', 'como-se-construye');
        expect(screen.getByRole('link', { name: 'DevFlow' })).toHaveAttribute('href', '/proyectos/devflow/');
        expect(screen.queryByRole('img')).not.toBeInTheDocument();

        await user.click(within(index).getByRole('link', { name: 'Expediente' }));
        expect(await screen.findByRole('heading', { level: 1, name: 'Expediente' })).toBeInTheDocument();
        await user.click(screen.getByRole('link', { name: /Volver a Visto Bueno/ }));
        expect(await screen.findByRole('heading', { level: 1, name: 'Visto Bueno' })).toBeInTheDocument();
    });

    it('links the ecosystem and the four actors from the product page', async (): Promise<void> => {
        renderRoute(`${COVER}producto/#ecosistema`);

        const article: HTMLElement = await screen.findByRole('article', { name: 'Producto' });
        const product = within(article);
        expect(product.getByRole('heading', { level: 2, name: 'Un núcleo, cuatro actores' })).toHaveAttribute('id', 'ecosistema');
        expect(product.getByRole('link', { name: 'ecosistema de Visto Bueno' })).toHaveAttribute('href', 'https://vistobueno.tech/');

        const sites: Readonly<Record<string, string>> = {
            Inmobiliarias: 'https://inmobiliarias.vistobueno.tech/',
            Inquilinos: 'https://alquilar.vistobueno.tech/',
            Propietarios: 'https://propietarios.vistobueno.tech/',
            Portales: 'https://portales.vistobueno.tech/'
        };
        for (const [actor, href] of Object.entries(sites)) {
            const heading: HTMLElement = product.getByRole('heading', { level: 3, name: actor });
            expect(within(heading).getByRole('link')).toHaveAttribute('href', href);
        }
    });

    it('indexes both AI sections and keeps links to the individual practices', async (): Promise<void> => {
        const path: string = `${COVER}ia-en-produccion/`;
        renderRoute(`${path}#controles-y-revision-humana`);

        const article: HTMLElement = await screen.findByRole('article', { name: 'IA en el producto' });
        const scope = within(article);
        const headings: HTMLElement[] = scope.getAllByRole('heading', { level: 2 });
        expect(headings.map((heading: HTMLElement): string => heading.textContent)).toEqual([
            'IA en los flujos de alquiler',
            'Cómo construí Visto Bueno con IA'
        ]);
        const index = within(scope.getByRole('list', { name: 'Secciones de esta página' }));
        for (const heading of headings) {
            expect(index.getByRole('link', { name: heading.textContent })).toHaveAttribute('href', `${path}#${heading.id}`);
        }
        for (
            const [anchor, practice] of Object.entries({
                'controles-y-revision-humana': 'Guardrails',
                'donde-interviene': 'Salidas estructuradas',
                'evaluacion-y-operacion': 'Evaluaciones reproducibles de modelos'
            })
        ) {
            expect(document.getElementById(anchor)).toHaveTextContent(practice);
        }
    });

    it.each([['producto', 'Producto', []], ['expediente', 'Expediente', ['El expediente: del link a los datos estructurados']], [
        'contratos',
        'Contratos',
        ['La ingesta de un contrato: del Word al modelo parametrizable', 'La instancia del contrato: expediente y modelo se unen']
    ], ['ia-en-produccion', 'IA en el producto', [
        'De la lectura del documento a la confirmación humana',
        'DevFlow de la especificación al commit'
    ]], ['arquitectura', 'Arquitectura', [
        'Arquitectura de Visto Bueno: frontends, monolito modular, datos e integraciones',
        'Las secciones del expediente: fotos versionadas entre contextos'
    ]]])(
        'renders %s on a direct visit with its own metadata and diagrams',
        async (slug: string, title: string, figures: string[]): Promise<void> => {
            const path: string = `${COVER}${slug}/`;
            renderRoute(path);

            const article: HTMLElement = await screen.findByRole('article', { name: title });
            const scope = within(article);
            expect(scope.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
            expect(scope.getByRole('link', { name: /Volver a Visto Bueno/ })).toHaveAttribute('href', COVER);
            expect(scope.queryAllByRole('img')).toHaveLength(figures.length);
            for (const figure of figures) {
                expect(scope.getByRole('img', { name: figure })).toBeInTheDocument();
            }
            await waitFor((): void => expect(document.title).toBe(`${title} · Visto Bueno · Franco Ojeda`));
            expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', `https://francode-mza.github.io${path}`);
        }
    );
});
