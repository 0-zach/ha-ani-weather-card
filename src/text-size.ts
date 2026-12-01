// The sizes of the card's text (issue #40): the temperature, the clock, the condition, the readings' values and the
// forecast's hours and figures. Each is a named step, relative to the size the card gives that text (which changes
// with its width and with what fits), or a size of its own in px, Home Assistant's own unit for type, which the card
// then shows at exactly that size. Pure, so the editors carry it without the cards' words.

/** The named steps, as a share of the card's own size */
export const TEXT_SIZES = { xsmall: 0.75, small: 0.875, medium: 1, large: 1.25, xlarge: 1.5 } as const;
/** The big value's steps reach further down: three quarters of 80 px is still large */
export const BIG_SIZES = { xsmall: 0.5, small: 0.75, medium: 1, large: 1.25, xlarge: 1.5 } as const;

export type TextSizeName = keyof typeof TEXT_SIZES;
/** A named step, or a size in px */
export type TextSize = TextSizeName | number;

/** A custom size's range, in px */
export const TEXT_PX_RANGE: readonly [number, number] = [6, 300];

export const TEXT_SIZE_OPTIONS = ['temperature_size', 'clock_size', 'condition_size', 'readings_size', 'forecast_size'] as const;
export type TextSizeOption = typeof TEXT_SIZE_OPTIONS[number];

/**
 * The size the card gives each text at a phone's width, in px: where a custom size starts from in the editors, and
 * what the forecast's (its figures') is a share of, since its hours and days grow with them
 */
export const TEXT_BASE_PX: Readonly<Record<TextSizeOption, number>> = { temperature_size: 80, clock_size: 15, condition_size: 17, readings_size: 16, forecast_size: 15 };

export interface TextSizeConfig {
    /** The temperature: the big value, or beside the condition when the time is the big value */
    temperature_size?: TextSize;
    /** The time and the date: on the location line, or as the big value with `hero: clock` */
    clock_size?: TextSize;
    /** The condition's name */
    condition_size?: TextSize;
    /** The readings' values */
    readings_size?: TextSize;
    /** The forecast's hours and figures, and its days */
    forecast_size?: TextSize;
}

/** The forecast card's strip is two rows tall: its text grows no further than this, and larger text takes its icons' room */
export const STRIP_SIZE_MAX = 1.5;

const named = (size: unknown): size is TextSizeName => typeof size === 'string' && Object.prototype.hasOwnProperty.call(TEXT_SIZES, size);

/** A custom size in px, within its range: a number, or one written "24" or "24px"; null for a named step or anything else */
export function customPx(size: unknown): number | null {
    const px = typeof size === 'number' ? size : typeof size === 'string' && /^\s*\d+(\.\d+)?\s*(px)?\s*$/i.test(size) ? parseFloat(size) : NaN;
    if (!isFinite(px)) return null;
    return Math.min(TEXT_PX_RANGE[1], Math.max(TEXT_PX_RANGE[0], px));
}

/** A named step's scale on the card's own size (the big value's steps with `big`); 1 for anything else */
export function stepScale(size: unknown, big = false): number {
    return named(size) ? (big ? BIG_SIZES : TEXT_SIZES)[size] : 1;
}

/** Whether a size is one in px, not a named step */
export function isCustomSize(size: unknown): boolean {
    return customPx(size) !== null;
}

/** A size as an editor's list shows it: its step's name, `custom` for a size in px, `medium` for none */
export function sizeChoice(size: unknown): TextSizeName | 'custom' {
    return isCustomSize(size) ? 'custom' : named(size) ? size : 'medium';
}

/** Whether a size is the card's own: unset, `medium`, or nothing the card can read */
export function isOwnSize(size: unknown): boolean {
    return !isCustomSize(size) && stepScale(size) === 1;
}

/** The forecast's scale: its step's, or a size in px as a share of its figures' own */
export function forecastScale(size: unknown): number {
    const px = customPx(size);
    return px === null ? stepScale(size) : px / TEXT_BASE_PX.forecast_size;
}

/**
 * What a config's sizes write on the card's element; null for one to take off. A named step is a scale the card's
 * CSS multiplies its own size by (`--awc-ts-*`); a size in px replaces it (`--awc-px-*`, with the line's height in
 * `--awc-lh-*`). With the time as the big value (`heroClock`), the big value is the clock's and the temperature's is
 * the figure beside the condition. The forecast's rows read their own variables already (the wall and the view set
 * theirs), so its size is written as those
 */
export function textSizeVars(config: TextSizeConfig, heroClock: boolean): Record<string, string | null> {
    const scale = (size: unknown, big = false) => { const k = isCustomSize(size) ? 1 : stepScale(size, big); return k === 1 ? null : String(k); };
    const px = (size: unknown, times = 1) => { const v = customPx(size); return v === null ? null : `${+(v * times).toFixed(2)}px`; };
    const big = heroClock ? config.clock_size : config.temperature_size;
    const forecast = forecastScale(config.forecast_size);
    const of = (base: number) => (forecast === 1 ? null : `${+(base * forecast).toFixed(2)}px`);
    return {
        '--awc-ts-hero': scale(big, true), '--awc-px-hero': px(big),
        // Beside the condition, the temperature is a line of text
        '--awc-ts-lead': scale(config.temperature_size), '--awc-px-lead': px(config.temperature_size), '--awc-lh-lead': px(config.temperature_size, 1.3),
        // On the location line; as the big value, the time's size is the big value's and the date keeps its step
        '--awc-ts-clock': scale(config.clock_size), '--awc-px-clock': heroClock ? null : px(config.clock_size), '--awc-lh-clock': heroClock ? null : px(config.clock_size, 1.34),
        '--awc-ts-cond': scale(config.condition_size), '--awc-px-cond': px(config.condition_size), '--awc-lh-cond': px(config.condition_size, 1.3),
        '--awc-ts-read': scale(config.readings_size), '--awc-px-read': px(config.readings_size), '--awc-lh-read': px(config.readings_size, 1.32),
        '--fc-label': of(11), '--fc-label-lh': of(14),
        '--fc-value': of(15), '--fc-value-lh': of(20),
        '--fc-d-size': of(15), '--fc-d-lh': of(20),
        // The days' columns hold their figures at any size, and a larger line has a taller row
        '--fc-d-day': of(40), '--fc-d-lo': of(34), '--fc-d-hi': of(34),
        '--fc-d-row': forecast > 1 ? `${+(32 * forecast).toFixed(2)}px` : null,
    };
}
