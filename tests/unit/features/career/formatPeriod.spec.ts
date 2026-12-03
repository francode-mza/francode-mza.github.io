import type { YearMonth } from '@features/career/domain/entities/YearMonth';
import { formatPeriod, formatYearMonth } from '@features/career/domain/policies/formatPeriod';
import { describe, expect, it } from 'vitest';

describe('formatPeriod', (): void => {
    it('names the month in Spanish without depending on Intl', (): void => {
        expect(formatYearMonth('2023-03')).toBe('mar 2023');
        expect(formatYearMonth('2019-12')).toBe('dic 2019');
    });

    it('formats a finished and an ongoing period', (): void => {
        expect(formatPeriod('2019-08', '2023-02')).toBe('ago 2019 – feb 2023');
        expect(formatPeriod('2023-03', null)).toBe('mar 2023 – actualidad');
    });

    it.each(['2023-3', '23-03', '2023-13', '2023-00'])('refuses the malformed year-month %s', (value: string): void => {
        expect((): string => formatYearMonth(value as YearMonth)).toThrow(`Invalid year-month "${value}": expected YYYY-MM.`);
    });
});
