import type { Year } from '@features/career/domain/entities/Year';
import type { YearMonth } from '@features/career/domain/entities/YearMonth';

const YEAR_MONTH_PATTERN: RegExp = /^\d{4}-\d{2}$/;

const YEAR_PATTERN: RegExp = /^\d{4}$/;

const MONTH_ABBREVIATIONS: readonly string[] = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

interface YearMonthParts {
    readonly month: string;
    readonly year: string;
}

function parseYearMonth(value: YearMonth): YearMonthParts {
    const month: string | undefined = YEAR_MONTH_PATTERN.test(value) ? MONTH_ABBREVIATIONS[Number(value.slice(5)) - 1] : undefined;

    if (month === undefined) {
        throw new Error(`Invalid year-month "${value}": expected YYYY-MM.`);
    }

    return { month, year: value.slice(0, 4) };
}

export function formatYearMonth(value: YearMonth): string {
    const { month, year }: YearMonthParts = parseYearMonth(value);

    return `${month} ${year}`;
}

export function formatYear(value: YearMonth): string {
    return parseYearMonth(value).year;
}

export function formatPeriod(start: YearMonth, end: YearMonth | null): string {
    return `${formatYearMonth(start)} – ${end === null ? 'actualidad' : formatYearMonth(end)}`;
}

function assertYear(value: Year): void {
    if (!YEAR_PATTERN.test(value)) {
        throw new Error(`Invalid year "${value}": expected YYYY.`);
    }
}

export function formatYearRange(start: Year, end: Year): string {
    assertYear(start);
    assertYear(end);

    return `${start} – ${end}`;
}
