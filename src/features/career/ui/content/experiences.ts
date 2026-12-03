import type { ExperienceEntry } from '@features/career/ui/content/ExperienceEntry';
import { ALMUNDO } from '@features/career/ui/content/experiences/almundo';
import { IRRIGACION } from '@features/career/ui/content/experiences/irrigacion';
import { ITTI_MONCHIS } from '@features/career/ui/content/experiences/itti-monchis';
import { ITTI_WEPA } from '@features/career/ui/content/experiences/itti-wepa';
import { IUGO_BCU } from '@features/career/ui/content/experiences/iugo-bcu';
import { SANTANDER } from '@features/career/ui/content/experiences/santander';
import { SITRACK } from '@features/career/ui/content/experiences/sitrack';
import { SLINGR } from '@features/career/ui/content/experiences/slingr';
import { TRIUNFO_SEGUROS } from '@features/career/ui/content/experiences/triunfo-seguros';

export const EXPERIENCES: readonly ExperienceEntry[] = [
    ITTI_WEPA,
    ITTI_MONCHIS,
    IUGO_BCU,
    SLINGR,
    SANTANDER,
    ALMUNDO,
    SITRACK,
    TRIUNFO_SEGUROS,
    IRRIGACION
];
