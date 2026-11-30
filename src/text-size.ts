// The sizes of the card's text (issue #40): the temperature, the clock, the condition, the readings' values and the
// forecast's hours and figures, each a named step or a percentage of the size the card gives it. The card's own sizes
// change with its width and with what fits, so a size is a scale on them, never a size of its own. Pure, so the
// editors carry it without the cards' words.

/** The named steps, as a share of the card's own size */
export const TEXT_SIZES = { xsmall: 0.75, small: 0.875, medium: 1, large: 1.25, xlarge: 1.5 } as const;

export type TextSizeName = keyof typeof TEXT_SIZES;
/** A named step, or a percentage of the card's own size (50 to 250) */
export type TextSize = TextSizeName | number;

/** A custom size's range, in percent */
export const TEXT_SIZE_RANGE: readonly [number, number] = [50, 250];

/** The options, and the CSS variable each one's scale is written to on the card */
export const TEXT_SIZE_OPTIONS = ['temperature_size', 'clock_size', 'condition_size', 'readings_size', 'forecast_size'] as const;
export type TextSizeOption = typeof TEXT_SIZE_OPTIONS[number];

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

/** A size's scale: a named step's, a percentage's within its range, and 1 for anything else */
export function textScale(size: unknown): number {
    if (typeof size === 'string' && Object.prototype.hasOwnProperty.call(TEXT_SIZES, size)) return TEXT_SIZES[size as TextSizeName];
    const percent = typeof size === 'number' ? size : typeof size === 'string' && size.trim() ? Number(size) : NaN;
    if (!isFinite(percent)) return 1;
    return Math.min(TEXT_SIZE_RANGE[1], Math.max(TEXT_SIZE_RANGE[0], percent)) / 100;
}

/** Whether a size is a percentage, not a named step */
export function isCustomSize(size: unknown): boolean {
    if (typeof size === 'number') return isFinite(size);
    return typeof size === 'string' && !!size.trim() && !Object.prototype.hasOwnProperty.call(TEXT_SIZES, size) && isFinite(Number(size));
}

/** A size as an editor's list shows it: its step's name, `custom` for a percentage, `medium` for none */
export function sizeChoice(size: unknown): TextSizeName | 'custom' {
    if (isCustomSize(size)) return 'custom';
    return typeof size === 'string' && Object.prototype.hasOwnProperty.call(TEXT_SIZES, size) ? size as TextSizeName : 'medium';
}

/** Whether a size is the card's own: unset, `medium`, 100, or nothing the card can read */
export function isOwnSize(size: unknown): boolean {
    return textScale(size) === 1;
}

/**
 * The scales a config sets, as CSS variables for the card's element; null for one that's the card's own, so it's
 * taken off. With the time as the big value (`heroClock`), the big value is the clock's and the temperature's is the
 * figure beside the condition
 */
export function textSizeVars(config: TextSizeConfig, heroClock: boolean): Record<string, string | null> {
    const k = (v: unknown) => textScale(v);
    const temperature = k(config.temperature_size), clock = k(config.clock_size), condition = k(config.condition_size);
    const readings = k(config.readings_size), forecast = k(config.forecast_size);
    const set = (v: number) => (v === 1 ? null : String(v));
    const px = (v: number, base: number) => (v === 1 ? null : `${+(base * v).toFixed(2)}px`);
    return {
        '--awc-ts-hero': set(heroClock ? clock : temperature),
        '--awc-ts-lead': set(temperature),
        '--awc-ts-clock': set(clock),
        '--awc-ts-cond': set(condition),
        '--awc-ts-read': set(readings),
        // The forecast's rows read these already (the wall and the view set their own)
        '--fc-label': px(forecast, 11), '--fc-label-lh': px(forecast, 14),
        '--fc-value': px(forecast, 15), '--fc-value-lh': px(forecast, 20),
        '--fc-d-size': px(forecast, 15), '--fc-d-lh': px(forecast, 20),
        // The days' columns hold their figures at any size, and a larger line has a taller row
        '--fc-d-day': px(forecast, 40), '--fc-d-lo': px(forecast, 34), '--fc-d-hi': px(forecast, 34),
        '--fc-d-row': forecast > 1 ? `${+(32 * forecast).toFixed(2)}px` : null,
    };
}
