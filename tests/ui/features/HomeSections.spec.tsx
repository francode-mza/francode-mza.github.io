import { COMPACT_PYRAMID_QUERY } from '@features/profile/ui/components/ProfilePyramid';
import { ProfileFacetsSection } from '@features/profile/ui/sections/ProfileFacetsSection';
import { ProfileIntroSection } from '@features/profile/ui/sections/ProfileIntroSection';
import { ProfileSkillsSection } from '@features/profile/ui/sections/ProfileSkillsSection';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderRoute } from '@tests/helpers/renderRoute';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

const PRODUCT_NAME: string = 'PRODUCTO: POC → MVP → PRODUCCIÓN';

const LEAD_NAME: string = 'LEAD: AI native';

function renderInRouter(node: ReactElement): ReturnType<typeof render> {
    return render(<MemoryRouter>{node}</MemoryRouter>);
}

interface MediaQueryStub {
    readonly change: (matching: readonly string[]) => void;
}

function stubMediaQueries(initial: readonly string[]): MediaQueryStub {
    let matching: readonly string[] = initial;
    const listeners: Set<() => void> = new Set();

    vi.stubGlobal('matchMedia', (query: string) => ({
        addEventListener: (_type: string, listener: () => void): void => {
            listeners.add(listener);
        },
        matches: matching.includes(query),
        media: query,
        removeEventListener: (_type: string, listener: () => void): void => {
            listeners.delete(listener);
        }
    }));

    return {
        change: (next: readonly string[]): void => {
            matching = next;
            listeners.forEach((listener: () => void): void => listener());
        }
    };
}

describe('the home sections', (): void => {
    it('keeps the intro short with links to the evidence and public profiles', (): void => {
        renderInRouter(<ProfileIntroSection />);

        expect(screen.getByRole('heading', { level: 1, name: 'Franco Ojeda' })).toBeInTheDocument();
        expect(screen.getByText('Tech Lead · backend, producto e IA')).toBeInTheDocument();
        expect(screen.getByText('Mendoza, Argentina')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'sistemas transaccionales' })).toHaveAttribute('href', '/trayectoria/itti-wepa/cash-api/');
        expect(screen.getByRole('link', { name: 'equipos de ingeniería' })).toHaveAttribute(
            'href',
            '/trayectoria/itti-wepa/liderazgo-del-equipo/'
        );
        expect(screen.getByRole('link', { name: 'Visto Bueno' })).toHaveAttribute('href', '/proyectos/visto-bueno/');
        expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/francode-mza');
        expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/franco-ojeda-tech/');
        expect(screen.queryAllByRole('heading', { level: 2 })).toEqual([]);
    });

    it('offers Proyectos and Trayectoria by the public profiles as well as in the header', async (): Promise<void> => {
        renderRoute('/');

        const profile: HTMLElement = await screen.findByRole('navigation', { name: 'Enlaces del perfil' });
        const primary: HTMLElement = screen.getByRole('navigation', { name: 'Principal' });
        const buttons: HTMLElement[] = within(profile).getAllByRole('link');

        expect(buttons.map(button => button.textContent)).toEqual(['Proyectos', 'Trayectoria', 'GitHub', 'LinkedIn']);
        expect(within(profile).getByRole('link', { name: 'Proyectos' })).toHaveAttribute(
            'href',
            within(primary).getByRole('link', { name: 'Proyectos' }).getAttribute('href')
        );
        expect(within(profile).getByRole('link', { name: 'Trayectoria' })).toHaveAttribute(
            'href',
            within(primary).getByRole('link', { name: 'Trayectoria' }).getAttribute('href')
        );
    });

    it('draws the six facets of the pyramid closed, each with its practice with AI', (): void => {
        renderInRouter(<ProfileSkillsSection />);

        const skills: HTMLElement = screen.getByRole('region', { name: 'Perfil técnico · IA' });

        expect(within(skills).getAllByRole('button', { expanded: false }).map(row => row.getAttribute('aria-label'))).toEqual([
            LEAD_NAME,
            'UX: UX dinámica',
            PRODUCT_NAME,
            'CALIDAD: TDD · revisión · diagnóstico',
            'BACKEND: SDD · RAG · integración',
            'ARQUITECTURA: Criterio · alternativas'
        ]);
        expect(within(skills).getByText('base técnica')).toBeInTheDocument();
        expect(within(skills).getByText('fundamento')).toBeInTheDocument();
        expect(within(skills).queryByRole('link')).not.toBeInTheDocument();
    });

    it('centers the lower pyramid labels vertically and starts the AI text at the left', (): void => {
        renderInRouter(<ProfileSkillsSection />);

        const product = within(screen.getByRole('button', { name: PRODUCT_NAME }));
        expect(product.getByText('› PRODUCTO')).toHaveAttribute('dominant-baseline', 'central');
        const headline = product.getByText('POC → MVP → PRODUCCIÓN');
        expect(headline).toHaveAttribute('dominant-baseline', 'central');
        expect(headline).toHaveAttribute('text-anchor', 'start');
        expect(within(screen.getByRole('button', { name: LEAD_NAME })).getByText('native')).toHaveAttribute('text-anchor', 'middle');
    });

    it('opens a facet with a click, showing its discipline and its practice with AI, and closes it with another', (): void => {
        renderInRouter(<ProfileSkillsSection />);
        const product: HTMLElement = screen.getByRole('button', { name: PRODUCT_NAME });

        fireEvent.click(product);

        expect(product).toHaveAttribute('aria-expanded', 'true');
        expect(product).toHaveAttribute('aria-controls', 'piramide-detalle');
        expect(screen.getByRole('group', { name: 'PRODUCTO: disciplina' })).toBeInTheDocument();
        const ai = screen.getByRole('group', { name: 'PRODUCTO: con IA' });
        expect(within(ai).getByRole('heading', { name: 'Con IA' })).toBeInTheDocument();
        expect(within(ai).getAllByRole('listitem').slice(-3).map(item => item.textContent)).toEqual([
            'POC · Prototipar para probar una hipótesis',
            'MVP · Acotar el flujo y probarlo con usuarios',
            'Producción · Analizar uso y priorizar mejoras'
        ]);
        expect(screen.queryByText('base técnica')).toBeNull();

        fireEvent.click(product);

        expect(product).toHaveAttribute('aria-expanded', 'false');
        expect(screen.queryByText('Producción · Analizar uso y priorizar mejoras')).toBeNull();
    });

    it('shows the Backend service and AI development cards', (): void => {
        renderInRouter(<ProfileSkillsSection />);
        fireEvent.click(screen.getByRole('button', { name: /^BACKEND:/ }));

        const discipline = screen.getByRole('group', { name: 'BACKEND: disciplina' });
        const tags = within(discipline).getByRole('list', { name: 'Desarrollo de servicios' });
        const ai = screen.getByRole('group', { name: 'BACKEND: con IA' });

        expect(within(tags).getAllByRole('listitem').map(tag => tag.textContent)).toEqual(['APIs', 'persistencia', 'integraciones']);
        expect(within(discipline).getByRole('heading', { name: 'BACKEND' }).closest('.fc-pyramid__card')).toBeNull();
        expect(within(discipline).getByText('Modelado de datos, consultas y transacciones')).toBeInTheDocument();
        expect(within(ai).getByRole('heading', { name: 'Desarrollo e integración con IA' })).toBeInTheDocument();
        expect(within(ai).getByText('Integración de modelos y validación de sus respuestas')).toBeInTheDocument();
    });

    it('opens the Architecture cards from the keyboard and links to the Visto Bueno architecture', async (): Promise<void> => {
        const user = userEvent.setup();
        renderRoute('/');
        const architecture = await screen.findByRole('button', { name: 'ARQUITECTURA: Criterio · alternativas' });
        fireEvent.keyDown(architecture, { key: 'Enter' });

        const discipline = screen.getByRole('group', { name: 'ARQUITECTURA: disciplina' });
        const tags = within(discipline).getByRole('list', { name: 'Diseño y evolución de sistemas' });
        const ai = screen.getByRole('group', { name: 'ARQUITECTURA: con IA' });

        expect(architecture).toHaveAttribute('aria-expanded', 'true');
        expect(within(tags).getAllByRole('listitem').map(tag => tag.textContent)).toEqual(['dominio', 'microservicios', 'modernización']);
        expect(within(discipline).getByText('Extracción incremental de monolitos')).toBeInTheDocument();
        const note: HTMLElement = within(discipline).getByRole('link', { name: 'De 0 a 1 · Monolitos modulares con DDD' });
        expect(note.closest('.fc-pyramid__card')).toBeNull();
        expect(note).toHaveAttribute('href', '/proyectos/visto-bueno/arquitectura/');
        expect(within(ai).getByRole('heading', { name: 'Criterio arquitectónico con IA' })).toBeInTheDocument();
        expect(within(ai).getByText('Tomo la decisión y dejo claros los motivos.')).toBeInTheDocument();
        expect(within(ai).getByText(/construyo una base de conocimiento compartida/)).toBeInTheDocument();

        note.focus();
        await user.keyboard('{Enter}');
        expect(await screen.findByRole('heading', { level: 1, name: 'Arquitectura' })).toBeInTheDocument();
    });

    it('shows the AI practices and tags for Calidad', (): void => {
        renderInRouter(<ProfileSkillsSection />);
        fireEvent.click(screen.getByRole('button', { name: /^CALIDAD:/ }));

        const ai = screen.getByRole('group', { name: 'CALIDAD: con IA' });
        const tags = within(ai).getByRole('list', { name: 'Temas de IA' });

        expect(within(ai).getByRole('heading', { name: 'IA para la calidad del software' })).toBeInTheDocument();
        expect(within(tags).getAllByRole('listitem').map(tag => tag.textContent)).toEqual(['TDD', 'revisión asistida', 'diagnóstico']);
        expect(within(ai).getByText('Revisión de cambios contra especificaciones')).toBeInTheDocument();
    });

    it('opens and closes a facet from the keyboard', (): void => {
        renderInRouter(<ProfileSkillsSection />);
        const lead: HTMLElement = screen.getByRole('button', { name: LEAD_NAME });

        fireEvent.keyDown(lead, { key: 'Enter' });
        expect(lead).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByRole('group', { name: 'LEAD: con IA' })).toBeInTheDocument();

        fireEvent.keyDown(lead, { key: 'a' });
        expect(lead).toHaveAttribute('aria-expanded', 'true');

        fireEvent.keyDown(lead, { key: ' ' });
        expect(lead).toHaveAttribute('aria-expanded', 'false');

        fireEvent.keyDown(lead, { key: ' ' });
        fireEvent.keyDown(lead, { key: 'Escape' });
        expect(lead).toHaveAttribute('aria-expanded', 'false');
    });

    it('closes the detail from its close control and returns focus to the facet', async (): Promise<void> => {
        const user = userEvent.setup();
        renderInRouter(<ProfileSkillsSection />);
        const product: HTMLElement = screen.getByRole('button', { name: PRODUCT_NAME });

        fireEvent.click(product);
        fireEvent.click(screen.getByRole('button', { name: 'Cerrar el detalle' }));
        expect(product).toHaveAttribute('aria-expanded', 'false');

        fireEvent.click(product);
        const close: HTMLElement = screen.getByRole('button', { name: 'Cerrar el detalle' });

        close.focus();
        await user.keyboard('{Enter}');
        expect(product).toHaveAttribute('aria-expanded', 'false');
        expect(product).toHaveFocus();
    });

    it('stacks the cards below the pyramid on a narrow screen and scrolls to them', (): void => {
        stubMediaQueries([COMPACT_PYRAMID_QUERY]);
        renderInRouter(<ProfileSkillsSection />);
        const skills: HTMLElement = screen.getByRole('region', { name: 'Perfil técnico · IA' });
        const architecture: HTMLElement = screen.getByRole('button', { name: 'ARQUITECTURA: Criterio · alternativas' });

        fireEvent.click(architecture);

        const detail: HTMLElement | null = skills.querySelector('#piramide-detalle');
        expect(detail).toBeInstanceOf(HTMLDivElement);
        expect(detail?.closest('svg')).toBeNull();
        expect(detail?.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
        const discipline: HTMLElement = screen.getByRole('group', { name: 'ARQUITECTURA: disciplina' });
        expect(within(discipline).getByRole('link', { name: 'De 0 a 1 · Monolitos modulares con DDD' })).toBeInTheDocument();
        expect(within(discipline).getByRole('button', { name: 'Cerrar el detalle' })).toBeInTheDocument();
        expect(within(screen.getByRole('group', { name: 'ARQUITECTURA: con IA' })).getByText('Tomo la decisión y dejo claros los motivos.'))
            .toBeInTheDocument();

        fireEvent.click(within(discipline).getByRole('button', { name: 'Cerrar el detalle' }));
        expect(architecture).toHaveAttribute('aria-expanded', 'false');
        expect(architecture).toHaveFocus();
        expect(skills.querySelector('#piramide-detalle')).toBeNull();
    });

    it('scrolls to the stacked cards without motion when the visitor prefers reduced motion', (): void => {
        stubMediaQueries([COMPACT_PYRAMID_QUERY, '(prefers-reduced-motion: reduce)']);
        renderInRouter(<ProfileSkillsSection />);

        fireEvent.click(screen.getByRole('button', { name: LEAD_NAME }));

        expect(document.getElementById('piramide-detalle')?.scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' });
    });

    it('moves the open cards beside the pyramid when the screen widens', (): void => {
        const media = stubMediaQueries([COMPACT_PYRAMID_QUERY]);
        renderInRouter(<ProfileSkillsSection />);
        fireEvent.click(screen.getByRole('button', { name: PRODUCT_NAME }));
        expect(document.getElementById('piramide-detalle')?.closest('svg')).toBeNull();

        act((): void => media.change([]));

        expect(document.getElementById('piramide-detalle')?.closest('svg')).toBeInstanceOf(SVGSVGElement);
    });

    it('leaves out the skills when the profile has no pyramid', (): void => {
        const { container } = renderInRouter(<ProfileSkillsSection pyramid={[]} />);

        expect(container).toBeEmptyDOMElement();
    });

    it('shows the Qué hago content after the skills, with working links to profile areas and evidence', async (): Promise<void> => {
        const user = userEvent.setup();
        renderRoute('/');

        const section: HTMLElement = await screen.findByRole('region', { name: 'Qué hago' });
        const headings: HTMLElement[] = screen.getAllByRole('heading', { level: 2 });

        expect(headings.map(heading => heading.textContent)).toEqual(['Perfil técnico · IA', 'Qué hago']);
        expect(section).toHaveAttribute('id', 'que-hago');
        expect(screen.getByRole('region', { name: 'Perfil técnico · IA' })).toHaveAttribute('id', 'habilidades');
        expect(within(section).getAllByRole('heading', { level: 3 }).map(heading => heading.textContent)).toEqual([
            'Backend',
            'Producto',
            'Interfaces',
            'IA',
            'Liderazgo',
            'Calidad'
        ]);

        const backend: HTMLElement = within(section).getByRole('region', { name: 'Backend' });
        expect(backend).toHaveTextContent('Desde 2019 construyo backend');
        expect(within(backend).getByRole('link', { name: 'Backend' })).toHaveAttribute('href', '/perfil/backend/');
        expect(within(backend).getByRole('link', { name: 'ledger con event sourcing' })).toHaveAttribute(
            'href',
            '/trayectoria/itti-wepa/cash-api/'
        );
        expect(within(backend).getByRole('heading', { level: 4, name: 'Tecnologías' })).toBeInTheDocument();
        expect(within(backend).getByText('Java 21')).toBeInTheDocument();

        const calidad: HTMLElement = within(section).getByRole('region', { name: 'Calidad' });
        expect(within(calidad).getByRole('link', { name: /pruebas de integración con Testcontainers y LocalStack/ })).toHaveAttribute(
            'href',
            '/trayectoria/itti-wepa/pruebas-como-regla/#integracion'
        );

        await user.click(within(backend).getByRole('link', { name: 'Backend' }));
        expect(await screen.findByRole('heading', { level: 1, name: 'Backend' })).toBeInTheDocument();
    });

    it('omits Qué hago when there are no profile areas', (): void => {
        const { container } = renderInRouter(<ProfileFacetsSection facets={[]} />);

        expect(container).toBeEmptyDOMElement();
    });
});
