import type { YearMonth } from '@features/career/domain/entities/YearMonth';

export interface Experience {
    readonly end: YearMonth | null;
    readonly organization: string;
    readonly role: string;
    readonly slug: string;
    readonly start: YearMonth;
    readonly summary: string;
}
