import type { YearMonth } from '@features/career/domain/entities/YearMonth';

const YEAR_MONTH_PATTERN: RegExp = /^\d{4}-\d{2}$/;

const MONTH_ABBREVIATIONS: readonly string[] = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export function formatYearMonth(value: YearMonth): string {
    const month: string | undefined = YEAR_MONTH_PATTERN.test(value) ? MONTH_ABBREVIATIONS[Number(value.slice(5)) - 1] : undefined;

    if (month === undefined) {
        throw new Error(`Invalid year-month "${value}": expected YYYY-MM.`);
    }

    return `${month} ${value.slice(0, 4)}`;
}

export function formatPeriod(start: YearMonth, end: YearMonth | null): string {
    return `${formatYearMonth(start)} – ${end === null ? 'actualidad' : formatYearMonth(end)}`;
}
