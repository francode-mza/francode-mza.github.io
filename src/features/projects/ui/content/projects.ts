import type { ProjectEntry } from '@features/projects/ui/content/ProjectEntry';
import { DEVFLOW } from '@features/projects/ui/content/projects/devflow';
import { GET_A_JOB } from '@features/projects/ui/content/projects/get-a-job';
import { NEXO } from '@features/projects/ui/content/projects/nexo';
import { VISTO_BUENO } from '@features/projects/ui/content/projects/visto-bueno';

export const PROJECTS: readonly ProjectEntry[] = [VISTO_BUENO, DEVFLOW, GET_A_JOB, NEXO];
