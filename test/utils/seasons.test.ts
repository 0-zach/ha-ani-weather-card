import { describe, it, expect } from 'vitest';
import { SEASONS, christmasNight, dateParts, halloweenNight, pastMidnight, seasonalOf, seasonsOn, type DateParts } from '../../src/seasons';

const at = (month: number, day: number, hour = 12, minute = 0): DateParts => ({ month, day, hour, minute });

describe('the seasons\' calendar', () => {
    it('is off unless a card asks: nothing, a wrong word and `off` as YAML reads it are all off', () => {
        for (const v of [undefined, null, '', 'off', false, 'easter', 1]) expect(seasonalOf(v), String(v)).toBe('off');
        expect(seasonalOf('auto')).toBe('auto');
        expect(seasonalOf(true)).toBe('auto');
        for (const s of SEASONS) expect(seasonalOf(s)).toBe(s);
        // Off shows nothing on any day, Christmas Day included
        expect(seasonsOn(undefined, at(12, 25))).toEqual([]);
        expect(seasonsOn('off', at(12, 25))).toEqual([]);
    });

    it('runs Christmas from 1 December to 6 January, and no other day', () => {
        const on = (d: DateParts) => seasonsOn('auto', d).includes('christmas');
        expect(on(at(11, 30, 23, 59))).toBe(false);
        expect(on(at(12, 1, 0, 0))).toBe(true);
        expect(on(at(12, 25))).toBe(true);
        expect(on(at(1, 6, 23, 59))).toBe(true);
        expect(on(at(1, 7, 0, 0))).toBe(false);
        expect(on(at(7, 15))).toBe(false);
    });

    it('runs the new year from five minutes before midnight to twenty past', () => {
        const on = (d: DateParts) => seasonsOn('auto', d).includes('new_year');
        expect(on(at(12, 31, 23, 54))).toBe(false);
        expect(on(at(12, 31, 23, 55))).toBe(true);
        expect(on(at(1, 1, 0, 19))).toBe(true);
        expect(on(at(1, 1, 0, 20))).toBe(false);
        expect(on(at(12, 30, 23, 58))).toBe(false);
        // Both at once as the year turns
        expect(seasonsOn('auto', at(1, 1, 0, 5))).toEqual(['christmas', 'new_year']);
        expect(pastMidnight(at(12, 31, 23, 58))).toBe(false);
        expect(pastMidnight(at(1, 1, 0, 1))).toBe(true);
    });

    it('runs Halloween from 25 October through its night, to six the next morning', () => {
        const on = (d: DateParts) => seasonsOn('auto', d).includes('halloween');
        expect(on(at(10, 24, 23, 59))).toBe(false);
        expect(on(at(10, 25, 0, 0))).toBe(true);
        expect(on(at(10, 31, 23, 30))).toBe(true);
        expect(on(at(11, 1, 5, 59))).toBe(true);
        expect(on(at(11, 1, 6, 0))).toBe(false);
        expect(on(at(12, 25))).toBe(false);
        // Only Halloween runs then
        expect(seasonsOn('auto', at(10, 31, 21))).toEqual(['halloween']);
        expect(halloweenNight(at(10, 31, 17, 59))).toBe(false);
        expect(halloweenNight(at(10, 31, 18))).toBe(true);
        expect(halloweenNight(at(11, 1, 5))).toBe(true);
        expect(halloweenNight(at(10, 30, 22))).toBe(false);
    });

    it('shows a season set by name whatever the date, and only that one', () => {
        expect(seasonsOn('christmas', at(7, 15))).toEqual(['christmas']);
        expect(seasonsOn('new_year', at(12, 25))).toEqual(['new_year']);
    });

    it('knows Christmas Eve\'s night, from six in the evening to six in the morning', () => {
        expect(christmasNight(at(12, 24, 17, 59))).toBe(false);
        expect(christmasNight(at(12, 24, 18))).toBe(true);
        expect(christmasNight(at(12, 25, 5, 59))).toBe(true);
        expect(christmasNight(at(12, 25, 6))).toBe(false);
    });

    it('reads the calendar where the card is: midnight comes to Sydney while London is still at lunch', () => {
        const ms = Date.UTC(2026, 11, 31, 13, 5);
        expect(dateParts(ms, 'Australia/Sydney')).toEqual({ month: 1, day: 1, hour: 0, minute: 5 });
        expect(dateParts(ms, 'Europe/London')).toEqual({ month: 12, day: 31, hour: 13, minute: 5 });
        expect(seasonsOn('auto', dateParts(ms, 'Australia/Sydney'))).toContain('new_year');
        expect(seasonsOn('auto', dateParts(ms, 'Europe/London'))).not.toContain('new_year');
    });
});
