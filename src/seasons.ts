// The seasons (the main bundle and the seasons bundle): which one the calendar says it is at the card's place, and
// what the two bundles hand each other. Pure, with no drawings: those are in the seasons bundle
// (animated-weather-card-seasons.js), which a card fetches only while `seasonal` is on and a season is running.
//
// Seasons are the one thing on the card that isn't the weather, so they're off unless a card asks for them, and
// they keep to skies where they could be seen.

import type { AnimatedWeatherCardConfig } from './types';

/** The seasons the card knows */
export const SEASONS = ['christmas', 'new_year', 'halloween', 'meteors'] as const;
export type Season = typeof SEASONS[number];

/** `seasonal`: off (the default), auto (the calendar decides), or one season whatever the date */
export type Seasonal = 'off' | 'auto' | Season;

export function seasonalOf(v: unknown): Seasonal {
    // A YAML-mode dashboard hands `off` over as false
    if (v === 'auto' || v === true) return 'auto';
    return (SEASONS as readonly unknown[]).includes(v) ? (v as Season) : 'off';
}

/** A moment on the calendar where the card is */
export interface DateParts {
    month: number;
    day: number;
    hour: number;
    minute: number;
}

/** The calendar's date and time at a moment (ms), in a time zone, else the device's */
export function dateParts(ms: number, timeZone?: string): DateParts {
    const parts: Record<string, number> = {};
    const format = new Intl.DateTimeFormat('en-US', { timeZone, month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
    for (const p of format.formatToParts(ms)) if (p.type !== 'literal') parts[p.type] = Number(p.value);
    return { month: parts.month, day: parts.day, hour: parts.hour % 24, minute: parts.minute };
}

/** Minutes into the day */
const minutes = (d: DateParts) => d.hour * 60 + d.minute;

/** Fireworks start five minutes before midnight and go on for twenty after */
export const NEW_YEAR_BEFORE_MIN = 5;
export const NEW_YEAR_AFTER_MIN = 20;

/** The meteor showers the card knows, in the year's order */
export const SHOWERS = ['perseids', 'geminids'] as const;
export type ShowerName = typeof SHOWERS[number];

/** Each shower's month and the first of its two nights: the Perseids' are those of 12 and 13 August, the Geminids' of 13 and 14 December */
const SHOWER_NIGHTS: Record<ShowerName, { month: number; day: number }> = {
    perseids: { month: 8, day: 12 },
    geminids: { month: 12, day: 13 },
};

/** A shower's two nights, from noon before the first to noon after the second: the sky says when it's night */
function showerNights(shower: ShowerName, d: DateParts): boolean {
    const { month, day } = SHOWER_NIGHTS[shower];
    return d.month === month && ((d.day === day && d.hour >= 12) || d.day === day + 1 || (d.day === day + 2 && d.hour < 12));
}

/** The shower a date shows: the one whose nights these are, else, with the season set by name, the one nearer in the year */
export function meteorShower(d: DateParts): ShowerName {
    const running = SHOWERS.find(shower => showerNights(shower, d));
    if (running) return running;
    // Days into a year of twelve even months: near enough to say which is nearer
    const days = (month: number, day: number) => (month - 1) * 30.5 + day;
    const apart = (shower: ShowerName) => {
        const gap = Math.abs(days(d.month, d.day) - days(SHOWER_NIGHTS[shower].month, SHOWER_NIGHTS[shower].day));
        return Math.min(gap, 366 - gap);
    };
    return apart('perseids') <= apart('geminids') ? 'perseids' : 'geminids';
}

/** Each season's days, and for the new year, its minutes */
const RUNS: Record<Season, (d: DateParts) => boolean> = {
    // 1 December to 6 January, Epiphany
    christmas: d => d.month === 12 || (d.month === 1 && d.day <= 6),
    new_year: d => (d.month === 12 && d.day === 31 && minutes(d) >= 1440 - NEW_YEAR_BEFORE_MIN)
        || (d.month === 1 && d.day === 1 && minutes(d) < NEW_YEAR_AFTER_MIN),
    // The week to 31 October, and its night through to six the next morning
    halloween: d => (d.month === 10 && d.day >= 25) || halloweenNight(d),
    // The year's two great meteor showers, each on its two best nights
    meteors: d => SHOWERS.some(shower => showerNights(shower, d)),
};

/** The seasons running: the calendar's with auto, the one named whatever the date, none when off */
export function seasonsOn(seasonal: unknown, date: DateParts): Season[] {
    const mode = seasonalOf(seasonal);
    if (mode === 'off') return [];
    if (mode !== 'auto') return [mode];
    return SEASONS.filter(s => RUNS[s](date));
}

/** Christmas Eve's night, from six in the evening to six in the morning: the sleigh's own night */
export function christmasNight(d: DateParts): boolean {
    return d.month === 12 && ((d.day === 24 && d.hour >= 18) || (d.day === 25 && d.hour < 6));
}

/** Halloween's night, from six in the evening to six in the morning: the witch's own night */
export function halloweenNight(d: DateParts): boolean {
    return (d.month === 10 && d.day === 31 && d.hour >= 18) || (d.month === 11 && d.day === 1 && d.hour < 6);
}

/** Midnight has struck: the fireworks before it are the early few */
export function pastMidnight(d: DateParts): boolean {
    return d.month === 1;
}

/** The card as the seasons bundle sees it. Plain names, since the bundles don't share a module scope */
export interface SeasonsHost {
    /** The card's element */
    element: HTMLElement;
    config(): AnimatedWeatherCardConfig | undefined;
    /** The calendar where the card is, at the cards' time */
    date(): DateParts;
    /** A night sky, as the planes' lights need one */
    night(): boolean;
    /** Reduced motion or animate: false: what's drawn stays still, and nothing crosses the sky */
    still(): boolean;
    paused(): boolean;
    /** The wind's speed, as the weather moves by it */
    wind(): number;
}

/** What the seasons bundle gives back */
export interface SeasonsOverlay {
    /** Show these seasons, as the card is now: none takes everything down */
    update(seasons: readonly Season[]): void;
    pause(): void;
    resume(): void;
    /** The card restarts its weather and has killed every tween on it: take down what was crossing the sky, keep the rest */
    land(): void;
    destroy(): void;
    /** Fly the season's fly-over, fire its volley or send its shooting star, now: the dev card's button (not in the first seasons bundles) */
    show?(): void;
}

export interface SeasonsViews {
    attach(host: SeasonsHost): SeasonsOverlay;
}
