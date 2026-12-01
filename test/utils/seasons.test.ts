import { describe, it, expect } from 'vitest';
import { SEASONS, christmasNight, dateParts, halloweenNight, leafSeason, meteorShower, nationalDay, pastMidnight, seasonalOf, seasonsOn, type DateParts } from '../../src/seasons';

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

    it('runs the new year from New Year\'s Eve\'s evening to a quarter past midnight', () => {
        const on = (d: DateParts) => seasonsOn('auto', d).includes('new_year');
        expect(on(at(12, 31, 16, 59))).toBe(false);
        expect(on(at(12, 31, 17, 0))).toBe(true);
        expect(on(at(12, 31, 23, 59))).toBe(true);
        expect(on(at(1, 1, 0, 14))).toBe(true);
        expect(on(at(1, 1, 0, 15))).toBe(false);
        expect(on(at(1, 1, 18))).toBe(false);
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

    it('runs the meteor showers on the Perseids\' nights, 12 and 13 August, and the Geminids\', 13 and 14 December', () => {
        const on = (d: DateParts) => seasonsOn('auto', d).includes('meteors');
        expect(on(at(8, 12, 11, 59))).toBe(false);
        expect(on(at(8, 12, 12, 0))).toBe(true);
        expect(on(at(8, 13, 2))).toBe(true);
        expect(on(at(8, 14, 4))).toBe(true);
        expect(on(at(8, 14, 12, 0))).toBe(false);
        expect(on(at(12, 13, 11, 59))).toBe(false);
        expect(on(at(12, 13, 12, 0))).toBe(true);
        expect(on(at(12, 14, 22))).toBe(true);
        expect(on(at(12, 15, 5))).toBe(true);
        expect(on(at(12, 15, 12, 0))).toBe(false);
        expect(on(at(12, 12, 23))).toBe(false);
        // And the Quadrantids', 3 and 4 January
        expect(on(at(1, 3, 11))).toBe(false);
        expect(on(at(1, 3, 22))).toBe(true);
        expect(on(at(1, 5, 3))).toBe(true);
        expect(on(at(1, 5, 12))).toBe(false);
        // Alone in August, with Christmas in December
        expect(seasonsOn('auto', at(8, 13, 1))).toEqual(['meteors']);
        expect(seasonsOn('auto', at(12, 13, 23))).toEqual(['christmas', 'meteors']);
        expect(seasonsOn('meteors', at(3, 15))).toEqual(['meteors']);
    });

    it('shows the shower whose nights these are, and by name the one nearer in the year', () => {
        expect(meteorShower(at(8, 13, 1))).toBe('perseids');
        expect(meteorShower(at(12, 14, 1))).toBe('geminids');
        expect(meteorShower(at(11, 29))).toBe('geminids');
        expect(meteorShower(at(1, 4, 2))).toBe('quadrantids');
        expect(meteorShower(at(12, 28))).toBe('quadrantids');
        expect(meteorShower(at(1, 20))).toBe('quadrantids');
        expect(meteorShower(at(3, 15))).toBe('quadrantids');
        expect(meteorShower(at(5, 1))).toBe('perseids');
        expect(meteorShower(at(7, 1))).toBe('perseids');
        expect(meteorShower(at(10, 1))).toBe('perseids');
        expect(meteorShower(at(10, 25))).toBe('geminids');
    });

    it('lights fireworks on the evening of the country\'s own day, and for no country it doesn\'t know', () => {
        const on = (d: DateParts, country?: string) => seasonsOn('auto', d, { country }).includes('national_day');
        expect(on(at(7, 4, 21), 'US')).toBe(true);
        expect(on(at(7, 4, 16, 59), 'US')).toBe(false);
        expect(on(at(7, 5, 21), 'US')).toBe(false);
        // Into the small hours, where summer's dark comes late: they're the evening before's
        expect(on(at(7, 5, 1, 59), 'US')).toBe(true);
        expect(on(at(7, 5, 2, 0), 'US')).toBe(false);
        expect(on(at(7, 4, 1), 'US')).toBe(false);
        expect(on(at(5, 1, 1), 'NL')).toBe(false);
        expect(on(at(4, 28, 0, 30), 'NL')).toBe(true);
        // Across a month's end
        expect(on(at(9, 1, 0, 30), 'MY')).toBe(true);
        expect(on(at(8, 1, 23), 'CH')).toBe(true);
        expect(on(at(8, 2, 1), 'CH')).toBe(true);
        expect(on(at(7, 4, 21), 'FR')).toBe(false);
        expect(on(at(7, 14, 22), 'fr')).toBe(true);
        expect(on(at(11, 5, 19), 'GB')).toBe(true);
        expect(on(at(7, 4, 21))).toBe(false);
        expect(on(at(7, 4, 21), 'ZZ')).toBe(false);
        // Only the table's own entries
        expect(nationalDay('constructor')).toBeUndefined();
        expect(nationalDay('toString')).toBeUndefined();
        expect(nationalDay(undefined)).toBeUndefined();
        expect(nationalDay('RO')).toBe(1201);
        // With Christmas on 1 December in Romania
        expect(seasonsOn('auto', at(12, 1, 20), { country: 'RO' })).toEqual(['christmas', 'national_day']);
    });

    it('sends up sky lanterns on the evenings of Lunar New Year and Diwali, by a table of years', () => {
        const on = (year: number | undefined, month: number, day: number, hour = 20) => seasonsOn('auto', { year, month, day, hour, minute: 0 }).includes('lanterns');
        expect(on(2027, 2, 6)).toBe(true);
        expect(on(2027, 2, 6, 16)).toBe(false);
        expect(on(2027, 10, 29)).toBe(true);
        expect(on(2028, 1, 26)).toBe(true);
        expect(on(2028, 2, 6)).toBe(false);
        expect(on(2035, 10, 30)).toBe(true);
        // A year the table doesn't have, or no year at all
        expect(on(2036, 1, 28)).toBe(false);
        expect(on(undefined, 2, 6)).toBe(false);
    });

    it('brings fireflies in midsummer\'s month, and turns the leaves by the hemisphere', () => {
        expect(seasonsOn('auto', at(6, 15, 21))).toEqual(['fireflies']);
        expect(seasonsOn('auto', at(6, 15, 21), { south: true })).toEqual([]);
        expect(seasonsOn('auto', at(12, 20, 21), { south: true })).toContain('fireflies');
        expect(seasonsOn('auto', at(12, 20, 21))).not.toContain('fireflies');
        expect(leafSeason(at(10, 10))).toBe('autumn');
        expect(leafSeason(at(4, 10))).toBe('spring');
        expect(leafSeason(at(10, 10), true)).toBe('spring');
        expect(leafSeason(at(4, 10), true)).toBe('autumn');
        expect(leafSeason(at(7, 10))).toBeUndefined();
        expect(leafSeason(at(1, 10), true)).toBeUndefined();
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
        expect(dateParts(ms, 'Australia/Sydney')).toEqual({ year: 2027, month: 1, day: 1, hour: 0, minute: 5 });
        expect(dateParts(ms, 'Europe/London')).toEqual({ year: 2026, month: 12, day: 31, hour: 13, minute: 5 });
        expect(seasonsOn('auto', dateParts(ms, 'Australia/Sydney'))).toContain('new_year');
        expect(seasonsOn('auto', dateParts(ms, 'Europe/London'))).not.toContain('new_year');
    });
});
