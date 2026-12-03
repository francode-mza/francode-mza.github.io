import type { Year } from '@features/career/domain/entities/Year';
import type { YearMonth } from '@features/career/domain/entities/YearMonth';
import { formatPeriod } from '@features/career/domain/policies/formatPeriod';
import { formatYear } from '@features/career/domain/policies/formatPeriod';
import { formatYearMonth } from '@features/career/domain/policies/formatPeriod';
import { formatYearRange } from '@features/career/domain/policies/formatPeriod';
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

    it('keeps only the year for the timeline', (): void => {
        expect(formatYear('2023-03')).toBe('2023');
    });

    it.each(['2023-3', '23-03', '2023-13', '2023-00'])('refuses the malformed year-month %s', (value: string): void => {
        expect((): string => formatYearMonth(value as YearMonth)).toThrow(`Invalid year-month "${value}": expected YYYY-MM.`);
        expect((): string => formatYear(value as YearMonth)).toThrow(`Invalid year-month "${value}": expected YYYY-MM.`);
    });

    it('formats a range of whole years', (): void => {
        expect(formatYearRange('2014', '2016')).toBe('2014 – 2016');
    });

    it.each([['14', '2016', '14'], ['2014', '2016-08', '2016-08']])(
        'refuses the malformed year range %s – %s',
        (start: string, end: string, invalid: string): void => {
            expect((): string => formatYearRange(start as Year, end as Year)).toThrow(`Invalid year "${invalid}": expected YYYY.`);
        }
    );
});
