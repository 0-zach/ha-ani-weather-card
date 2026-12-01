// The unit a weather entity's rain comes in, for the forecast (the hours,
// the days, the view, the wall) and the note writer alike. Home Assistant's
// weather entities say theirs; without one, the server's unit system decides.

import type { HomeAssistant } from './types';

type UnitSystem = Partial<HomeAssistant['config']['unit_system']>;

/** The entity's precipitation_unit, else the unit system's: its accumulated_precipitation, or inches where it measures miles, else mm */
export function precipitationUnit(attributes: Record<string, unknown> | undefined, system?: UnitSystem): string {
    const own = attributes?.precipitation_unit;
    if (own !== undefined && own !== null && own !== '') return String(own);
    return system?.accumulated_precipitation || (system?.length === 'mi' ? 'in' : 'mm');
}

// The card's own units (issue #42): a card can show its temperatures in °C or °F and its wind in another unit than
// Home Assistant gives them in. The card reads everything through one Home Assistant as seen in those units
// (`seeUnits`, as place.ts sees it from another place): its weather entity's temperatures and winds, the sensors the
// card names, and the unit system, each converted with its unit, so every reading, threshold and scale that reads a
// value with its unit follows. The forecast comes over the page's shared subscription, in the entity's units, so each
// card converts its own copy (`unitsForecast`).

type Entity = HomeAssistant['states'][string];

export type TemperatureUnit = '°C' | '°F';
export const WIND_UNITS = ['km/h', 'mph', 'm/s', 'kn', 'ft/s'] as const;
export type WindUnit = typeof WIND_UNITS[number];

/** What a card shows in place of Home Assistant's units; a part left out stays Home Assistant's */
export interface CardUnits {
    temperature?: TemperatureUnit;
    wind?: WindUnit;
    /** Changes when the units do */
    key: string;
}

export interface UnitsConfig {
    /** The card's temperatures: `C` or `F`, or `both` for Home Assistant's own with the other beside it. Home Assistant's own when left out */
    temperature_unit?: 'C' | 'F' | 'both' | string;
    /** The card's wind speeds: `km/h`, `mph`, `m/s`, `kn` or `ft/s`. Home Assistant's own when left out */
    wind_speed_unit?: WindUnit | string;
}

/** `temperature_unit` as written: C, F or both, however it's spelled; nothing for anything else */
export function temperatureChoice(value: unknown): 'C' | 'F' | 'both' | undefined {
    const v = typeof value === 'string' ? value.trim().toLowerCase().replace('°', '') : '';
    return v === 'c' || v === 'celsius' ? 'C' : v === 'f' || v === 'fahrenheit' ? 'F' : v === 'both' ? 'both' : undefined;
}

/** `wind_speed_unit` as written, one of Home Assistant's own wind units; nothing for anything else */
export function windChoice(value: unknown): WindUnit | undefined {
    const v = typeof value === 'string' ? value.trim().toLowerCase() : '';
    const unit = v === 'kph' || v === 'kmh' ? 'km/h' : v === 'kt' || v === 'knots' ? 'kn' : v === 'ms' ? 'm/s' : v;
    return (WIND_UNITS as readonly string[]).includes(unit) ? unit as WindUnit : undefined;
}

/** The units a config sets, or null for Home Assistant's own */
export function cardUnits(config: UnitsConfig | undefined): CardUnits | null {
    const t = temperatureChoice(config?.temperature_unit);
    const temperature = t === 'C' ? '°C' : t === 'F' ? '°F' : undefined;
    const wind = windChoice(config?.wind_speed_unit);
    return temperature || wind ? { temperature, wind, key: `${temperature ?? ''}|${wind ?? ''}` } : null;
}

const isFahrenheit = (unit: unknown) => typeof unit === 'string' && /F/.test(unit);
const isTemperatureUnit = (unit: unknown) => typeof unit === 'string' && /^\s*°?\s*[CF]\s*$/.test(unit);
const KMH: Record<string, number> = { 'km/h': 1, 'mph': 1.609344, 'm/s': 3.6, 'kn': 1.852, 'ft/s': 1.09728 };
// Only the float's noise is rounded off: the card rounds what it shows, once, from the converted value
const clean = (v: number) => Math.round(v * 1e6) / 1e6;

/** A temperature in another unit; as it is where the units agree */
export function convertTemperature(value: number, from: unknown, to: TemperatureUnit): number {
    if (isFahrenheit(from) === (to === '°F')) return value;
    return clean(to === '°F' ? value * 9 / 5 + 32 : (value - 32) * 5 / 9);
}

/** A wind speed in another unit; as it is where the units agree or one isn't a wind's */
export function convertWind(value: number, from: unknown, to: WindUnit): number {
    const f = windChoice(from);
    if (!f || f === to) return value;
    return clean(value * KMH[f] / KMH[to]);
}

const TEMPERATURES = ['temperature', 'templow', 'apparent_temperature', 'dew_point'] as const;
const WINDS = ['wind_speed', 'wind_gust_speed'] as const;

function convertFields<T extends Record<string, unknown>>(row: T, from: { temperature: unknown; wind: unknown }, to: CardUnits): T {
    const out: Record<string, unknown> = { ...row };
    if (to.temperature) for (const k of TEMPERATURES) if (typeof out[k] === 'number') out[k] = convertTemperature(out[k] as number, from.temperature, to.temperature);
    if (to.wind) for (const k of WINDS) if (typeof out[k] === 'number') out[k] = convertWind(out[k] as number, from.wind, to.wind);
    return out as T;
}

/** The units a weather entity's values come in */
export function entityUnits(weather: Entity | undefined, system?: UnitSystem): { temperature: string; wind: string } {
    return {
        temperature: String(weather?.attributes?.temperature_unit ?? system?.temperature ?? '°C'),
        wind: String(weather?.attributes?.wind_speed_unit ?? 'km/h'),
    };
}

const forecasts = new WeakMap<object, Map<string, unknown[]>>();

/**
 * A forecast in the card's units: each entry's temperatures and winds, from the units the entity gives them in (as
 * Home Assistant has it, not as the card sees it). The same entries give the same list back, so nothing reads it as
 * a new forecast
 */
export function unitsForecast<T extends Record<string, unknown>>(entries: T[] | null, from: { temperature: unknown; wind: unknown }, to: CardUnits | null): T[] | null {
    if (!entries || !to) return entries;
    const key = `${String(from.temperature)}|${String(from.wind)}>${to.key}`;
    let made = forecasts.get(entries);
    if (!made) forecasts.set(entries, made = new Map());
    let out = made.get(key) as T[] | undefined;
    if (!out) made.set(key, out = entries.map(e => convertFields(e, from, to)));
    return out;
}

/** An entity in the card's units: a weather entity's temperatures and winds, a sensor's state by its own unit */
function convertEntity(entity: Entity, to: CardUnits): Entity {
    const a = entity.attributes ?? {};
    if (entity.entity_id?.startsWith('weather.')) {
        const from = entityUnits(entity);
        const attributes = convertFields(a, from, to);
        if (to.temperature) attributes.temperature_unit = to.temperature;
        if (to.wind && windChoice(from.wind)) attributes.wind_speed_unit = to.wind;
        return { ...entity, attributes };
    }
    const unit = a.unit_of_measurement;
    const value = Number(entity.state);
    if (entity.state === '' || !isFinite(value)) return entity;
    if (to.temperature && isTemperatureUnit(unit) && isFahrenheit(unit) !== (to.temperature === '°F')) {
        return { ...entity, state: String(convertTemperature(value, unit, to.temperature)), attributes: { ...a, unit_of_measurement: to.temperature } };
    }
    if (to.wind && windChoice(unit) && windChoice(unit) !== to.wind) {
        return { ...entity, state: String(convertWind(value, unit, to.wind)), attributes: { ...a, unit_of_measurement: to.wind } };
    }
    return entity;
}

/** Home Assistant as seen in a card's units, as `seeUnits` makes it */
type InUnits = HomeAssistant & { awcUnits?: string; awcUnitsBase?: HomeAssistant };

/**
 * Home Assistant as it was before a card's units: the view that opens on tap is handed its card's own view of it, and
 * converts for itself, the forecast included, from the units the entity really comes in
 */
export function unitsBase(hass: HomeAssistant): HomeAssistant {
    return (hass as InUnits).awcUnitsBase ?? hass;
}

/** Every entity a config names, wherever in it: its weather, its sensors, its readings' */
export function entitiesNamed(config: unknown, found = new Set<string>()): Set<string> {
    if (typeof config === 'string') { if (/^[a-z_]+\.[a-z0-9_]+$/.test(config)) found.add(config); }
    else if (Array.isArray(config)) for (const v of config) entitiesNamed(v, found);
    else if (config && typeof config === 'object') for (const v of Object.values(config)) entitiesNamed(v, found);
    return found;
}

/**
 * One card's units: Home Assistant seen in them. Reading through it is reading Home Assistant (its services and its
 * connection are its own); the entities the card names and the unit system are in the card's units. A converted
 * entity is kept for as long as Home Assistant keeps the one it came from, so an update that changed nothing reads
 * as none
 */
export class UnitsView {
    units: CardUnits | null = null;
    private ids: string[] = [];
    private made = new WeakMap<object, Entity>();

    /** Read the config's units and the entities it names; true when the units changed */
    set(config: UnitsConfig): boolean {
        const units = cardUnits(config);
        const changed = (units?.key ?? '') !== (this.units?.key ?? '');
        this.units = units;
        this.ids = units ? [...entitiesNamed(config)] : [];
        if (changed) this.made = new WeakMap();
        return changed;
    }

    /** Home Assistant as the card reads it: its own, or in the card's units */
    see(hass: HomeAssistant): HomeAssistant {
        const to = this.units;
        if (!to) return hass;
        const out = Object.create(hass) as InUnits;
        const states = Object.create(hass.states) as HomeAssistant['states'];
        for (const id of this.ids) {
            const entity = hass.states[id];
            if (!entity) continue;
            let seen = this.made.get(entity);
            if (!seen) this.made.set(entity, seen = convertEntity(entity, to));
            if (seen !== entity) states[id] = seen;
        }
        out.states = states;
        const system = hass.config?.unit_system;
        out.config = {
            ...hass.config,
            unit_system: { ...system, ...(to.temperature ? { temperature: to.temperature } : {}), ...(to.wind ? { wind_speed: to.wind } : {}) },
        } as HomeAssistant['config'];
        out.awcUnits = to.key;
        out.awcUnitsBase = hass;
        return out;
    }
}
