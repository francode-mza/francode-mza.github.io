import type { CareerEntry } from '@features/career/ui/content/CareerEntry';
import { ALMUNDO } from '@features/career/ui/content/experiences/almundo';
import { ITTI_MONCHIS } from '@features/career/ui/content/experiences/itti-monchis';
import { ITTI_WEPA } from '@features/career/ui/content/experiences/itti-wepa';
import { IUGO_BCU } from '@features/career/ui/content/experiences/iugo-bcu';
import { PRIMEROS_TRABAJOS } from '@features/career/ui/content/experiences/primeros-trabajos';
import { SANTANDER } from '@features/career/ui/content/experiences/santander';
import { SITRACK } from '@features/career/ui/content/experiences/sitrack';
import { SLINGR } from '@features/career/ui/content/experiences/slingr';
import { TRIUNFO_SEGUROS } from '@features/career/ui/content/experiences/triunfo-seguros';

export const EXPERIENCES: readonly CareerEntry[] = [
    ITTI_WEPA,
    ITTI_MONCHIS,
    IUGO_BCU,
    SLINGR,
    SANTANDER,
    ALMUNDO,
    SITRACK,
    TRIUNFO_SEGUROS,
    PRIMEROS_TRABAJOS
];
