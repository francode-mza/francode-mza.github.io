import type { ProjectKind } from '@features/projects/domain/entities/ProjectKind';

export const PROJECT_KIND_LABELS: Readonly<Record<ProjectKind, string>> = { method: 'Método', product: 'Producto', research: 'I+D' };
