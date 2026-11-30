import { describe, it, expect, afterEach, vi } from 'vitest';
import '../../src/animated-weather-card';
import { UnitsView, cardUnits, convertTemperature, convertWind, entitiesNamed, temperatureChoice, unitsBase, unitsForecast, windChoice } from '../../src/units';
import { noteStorageKey } from '../../src/note-generator';
import type { HomeAssistant } from '../../src/types';

const weather = (unit = '°C', wind = 'km/h') => ({
    entity_id: 'weather.home', state: 'sunny',
    attributes: { temperature: 20, apparent_temperature: 18, dew_point: 10, humidity: 60, pressure: 1013, wind_speed: 36, wind_gust_speed: 72, temperature_unit: unit, wind_speed_unit: wind, pressure_unit: 'hPa' },
});
const sensor = (id: string, state: string, unit: string) => ({ entity_id: id, state, attributes: { unit_of_measurement: unit } });
const home = (states: Record<string, unknown>) => ({ states, config: { unit_system: { temperature: '°C', length: 'km' } }, connection: {} }) as unknown as HomeAssistant;

describe('a card\'s own units', () => {
    it('reads temperature_unit and wind_speed_unit however they\'re spelled, and nothing else', () => {
        expect(temperatureChoice('F')).toBe('F');
        expect(temperatureChoice('°f')).toBe('F');
        expect(temperatureChoice('celsius')).toBe('C');
        expect(temperatureChoice('both')).toBe('both');
        for (const v of [undefined, '', 'K', 3, true, 'constructor']) expect(temperatureChoice(v), String(v)).toBeUndefined();
        expect(windChoice('MPH')).toBe('mph');
        expect(windChoice('m/s')).toBe('m/s');
        expect(windChoice('knots')).toBe('kn');
        expect(windChoice('furlongs')).toBeUndefined();
        // Left out, or both: Home Assistant's own, so nothing is converted
        expect(cardUnits({})).toBeNull();
        expect(cardUnits({ temperature_unit: 'both' })).toBeNull();
        expect(cardUnits({ temperature_unit: 'F' })).toMatchObject({ temperature: '°F', wind: undefined });
        expect(cardUnits({ wind_speed_unit: 'mph' })).toMatchObject({ temperature: undefined, wind: 'mph' });
    });

    it('converts temperatures and winds to a tenth, and leaves a value in its own unit as it is', () => {
        expect(convertTemperature(20, '°C', '°F')).toBe(68);
        expect(convertTemperature(-40, '°C', '°F')).toBe(-40);
        expect(convertTemperature(70, '°F', '°C')).toBeCloseTo(21.111, 3);
        // Rounded once, by the card, from the converted value: 4.7 °C is 40.46 °F, so 40, never 41 by way of 40.5
        expect(Math.round(convertTemperature(4.7, '°C', '°F'))).toBe(40);
        expect(Math.round(convertWind(12, 'km/h', 'mph'))).toBe(7);
        expect(convertTemperature(21.37, '°C', '°C')).toBe(21.37);
        expect(convertWind(36, 'km/h', 'm/s')).toBe(10);
        expect(convertWind(10, 'm/s', 'km/h')).toBe(36);
        expect(convertWind(100, 'km/h', 'mph')).toBeCloseTo(62.137, 3);
        expect(convertWind(10, 'mph', 'mph')).toBe(10);
        expect(convertWind(10, 'Beaufort', 'mph')).toBe(10);
    });

    it('shows Home Assistant in the card\'s units: its weather, the sensors it names and the unit system, and nothing else', () => {
        const view = new UnitsView();
        const config = { entity: 'weather.home', outdoor_sensor_entity: 'sensor.out', readings: [{ type: 'wind', entity: 'sensor.wind' }, 'humidity'], temperature_unit: 'F', wind_speed_unit: 'mph' };
        expect(view.set(config)).toBe(true);
        expect(view.set(config)).toBe(false);
        const states = { 'weather.home': weather(), 'sensor.out': sensor('sensor.out', '25', '°C'), 'sensor.wind': sensor('sensor.wind', '10', 'm/s'), 'sensor.other': sensor('sensor.other', '25', '°C'), 'sensor.power': sensor('sensor.out', '25', 'W') };
        const hass = home(states);
        const seen = view.see(hass);
        const w = seen.states['weather.home'].attributes;
        expect(w).toMatchObject({ temperature: 68, apparent_temperature: 64.4, dew_point: 50, temperature_unit: '°F', wind_speed_unit: 'mph', humidity: 60, pressure: 1013 });
        expect(w.wind_speed).toBeCloseTo(22.369, 3);
        expect(w.wind_gust_speed).toBeCloseTo(44.739, 3);
        expect(seen.states['sensor.out']).toMatchObject({ state: '77', attributes: { unit_of_measurement: '°F' } });
        expect(Number(seen.states['sensor.wind'].state)).toBeCloseTo(22.369, 3);
        expect(seen.states['sensor.wind'].attributes.unit_of_measurement).toBe('mph');
        // A sensor the card doesn't name, and one that's no temperature, are Home Assistant's own
        expect(seen.states['sensor.other']).toBe(states['sensor.other']);
        expect(seen.config.unit_system.temperature).toBe('°F');
        // Home Assistant's own is untouched, and its services and connection are read through
        expect(states['weather.home'].attributes.temperature).toBe(20);
        expect(hass.config.unit_system.temperature).toBe('°C');
        expect(seen.connection).toBe(hass.connection);
        // The same entity gives the same converted one, so an update that changed nothing reads as none
        expect(view.see(home({ ...states })).states['weather.home']).toBe(seen.states['weather.home']);
        expect(view.see(home({ ...states, 'weather.home': weather() })).states['weather.home']).not.toBe(seen.states['weather.home']);
        // An entity already in the card's units is left as it is
        const us = home({ 'weather.home': weather('°F', 'mph') });
        expect(view.see(us).states['weather.home'].attributes).toMatchObject({ temperature: 20, wind_speed: 36 });
        // Handed on (the view that opens on tap gets its card's), it's unwrapped first, so nothing converts twice
        expect(unitsBase(seen)).toBe(hass);
        expect(unitsBase(hass)).toBe(hass);
        // No units of its own: Home Assistant as it is
        const plain = new UnitsView();
        plain.set({});
        expect(plain.see(hass)).toBe(hass);
        expect([...entitiesNamed(config)].sort()).toEqual(['sensor.out', 'sensor.wind', 'weather.home']);
    });

    it('converts a card\'s copy of the forecast, and gives the same list back for the same entries', () => {
        const entries = [{ datetime: '2026-12-01T10:00:00Z', temperature: 20, templow: 10, apparent_temperature: 18, wind_speed: 36, precipitation: 2, humidity: 50 }];
        const to = cardUnits({ temperature_unit: 'F', wind_speed_unit: 'm/s' });
        const out = unitsForecast(entries, { temperature: '°C', wind: 'km/h' }, to)!;
        expect(out[0]).toMatchObject({ temperature: 68, templow: 50, apparent_temperature: 64.4, wind_speed: 10, precipitation: 2, humidity: 50 });
        expect(entries[0].temperature).toBe(20);
        expect(unitsForecast(entries, { temperature: '°C', wind: 'km/h' }, to)).toBe(out);
        expect(unitsForecast(entries, { temperature: '°C', wind: 'km/h' }, null)).toBe(entries);
        expect(unitsForecast(null, { temperature: '°C', wind: 'km/h' }, to)).toBeNull();
    });

    it('keeps a note for a card in its own units apart from the note other cards share', () => {
        const shared = noteStorageKey({ entity: 'weather.home' }, 'en', 'UTC');
        expect(noteStorageKey({ entity: 'weather.home', temperature_unit: 'both' }, 'en', 'UTC')).toBe(shared);
        expect(noteStorageKey({ entity: 'weather.home', temperature_unit: 'F' }, 'en', 'UTC')).not.toBe(shared);
        expect(noteStorageKey({ entity: 'weather.home', wind_speed_unit: 'mph' }, 'en', 'UTC')).not.toBe(noteStorageKey({ entity: 'weather.home', temperature_unit: 'F' }, 'en', 'UTC'));
    });

    it('draws the card in its units, with the unit\'s letter beside the degree sign, and both with the other unit beside it', async () => {
        vi.useFakeTimers();
        const draw = async (config: object) => {
            const card = document.createElement('animated-weather-card') as HTMLElement & { setConfig(config: object): void; hass: unknown };
            card.setConfig({ type: 'custom:animated-weather-card', entity: 'weather.home', ...config });
            card.hass = { ...home({ 'weather.home': weather() }), language: 'en', localize: () => '' };
            document.body.appendChild(card);
            await vi.advanceTimersByTimeAsync(1000);
            return card;
        };
        const text = (card: HTMLElement, selector: string) => card.querySelector(selector)?.textContent ?? null;
        // Left as it is: Home Assistant's own, and no letter
        const own = await draw({});
        expect(text(own, '.temperature-value')).toBe('20');
        expect(own.querySelector('.awc-unit')).toBeNull();
        expect(own.querySelector('.awc-other')).toBeNull();
        expect(own.textContent).toContain('36 km/h');
        const us = await draw({ temperature_unit: 'F', wind_speed_unit: 'mph' });
        expect(text(us, '.temperature-value')).toBe('68');
        expect(text(us, '.awc-unit')).toBe('F');
        expect(us.textContent).toContain('22 mph');
        expect(us.textContent).not.toContain('km/h');
        // The note writer listens to the forecast itself: the card hands it the entries in its units
        const writer = us as unknown as { forecastIn(entries: object[]): Array<{ temperature: number }> };
        expect(writer.forecastIn([{ datetime: '2026-12-01T10:00:00Z', temperature: 20 }])[0].temperature).toBe(68);
        expect((own as unknown as typeof writer).forecastIn([{ datetime: '2026-12-01T10:00:00Z', temperature: 20 }])[0].temperature).toBe(20);
        // Beside the big temperature the letter is 70% of the figures, raised; in a line of text it's their size
        const css = us.querySelector('style')!.textContent!;
        expect(/\.temperature \.awc-unit\s*\{[^}]*font-size:\s*0\.7em[^}]*vertical-align/.test(css)).toBe(true);
        expect(/[\s}]\.awc-unit\s*\{[^}]*font-size/.test(css.replace(/\.temperature \.awc-unit\s*\{[^}]*\}/, ''))).toBe(false);
        // Named as it already is: the same figures, and the letter
        const named = await draw({ temperature_unit: 'C' });
        expect(text(named, '.temperature-value')).toBe('20');
        expect(text(named, '.awc-unit')).toBe('C');
        const both = await draw({ temperature_unit: 'both' });
        expect(text(both, '.temperature-value')).toBe('20');
        expect(text(both, '.awc-unit')).toBe('C');
        expect(text(both, '.awc-other')).toBe('68°F');
        // It leads the condition's line, clear of the sun's light beside the big temperature
        expect(both.querySelector('.awc-lead-row > .awc-other + .weather-desc')).not.toBeNull();
        expect(both.querySelector('.temperature .awc-other')).toBeNull();
        // The strip has the other on its quiet line
        const strip = await draw({ temperature_unit: 'both', compact: true });
        expect(strip.querySelector('.awc-other')).toBeNull();
        expect(text(strip, '.awc-meta-text')).toContain('68°F');
        // A new reading reaches the other unit's figure too
        (both as unknown as { hass: unknown }).hass = { ...home({ 'weather.home': { ...weather(), attributes: { ...weather().attributes, temperature: 25 } } }), language: 'en', localize: () => '' };
        await vi.advanceTimersByTimeAsync(1000);
        expect(text(both, '.awc-other')).toBe('77°F');
    });
});

describe('the big temperature\'s decimals', () => {
    const draw = async (config: object, temperature: number, language = 'en') => {
        const card = document.createElement('animated-weather-card') as HTMLElement & { setConfig(config: object): void; hass: unknown };
        card.setConfig({ type: 'custom:animated-weather-card', entity: 'weather.home', ...config });
        const hass = (t: number) => ({ ...home({ 'weather.home': { ...weather(), attributes: { ...weather().attributes, temperature: t } } }), language, locale: { language }, localize: () => '' });
        card.hass = hass(temperature);
        document.body.appendChild(card);
        await vi.advanceTimersByTimeAsync(1000);
        return { card, set: async (t: number) => { card.hass = hass(t); await vi.advanceTimersByTimeAsync(1000); } };
    };

    it('are a span of their own, smaller than the whole degrees, and the text reads the same', async () => {
        vi.useFakeTimers();
        const { card, set } = await draw({ temperature_decimals: 1 }, 21.5);
        const value = card.querySelector('.temperature > .temperature-value')!;
        expect(value.textContent).toBe('21.5');
        expect(value.querySelector('.awc-dec')!.textContent).toBe('.5');
        expect(value.firstChild!.textContent).toBe('21');
        // Half the big value's size
        expect(/\.temperature \.awc-dec\s*\{[^}]*font-size:\s*0\.7em/.test(card.querySelector('style')!.textContent!)).toBe(true);
        // A new reading is written as plain text, and split again
        await set(-3.2);
        expect(value.textContent).toMatch(/^[-−]3\.2$/);
        expect(value.querySelector('.awc-dec')!.textContent).toBe('.2');
        // Whatever writes it, in either bundle (the slide's hour, the view)
        value.textContent = '18.4';
        await vi.advanceTimersByTimeAsync(10);
        expect(value.querySelector('.awc-dec')!.textContent).toBe('.4');
        expect(value.textContent).toBe('18.4');
        value.textContent = '--';
        await vi.advanceTimersByTimeAsync(10);
        expect(value.querySelector('.awc-dec')).toBeNull();
    });

    it('leave whole degrees as they are, and read a comma as the language writes it', async () => {
        vi.useFakeTimers();
        const whole = await draw({}, 21.5);
        expect(whole.card.querySelector('.temperature-value')!.textContent).toBe('22');
        expect(whole.card.querySelector('.awc-dec')).toBeNull();
        const german = await draw({ temperature_decimals: 1 }, 21.5, 'de');
        const value = german.card.querySelector('.temperature > .temperature-value')!;
        expect(value.textContent).toBe('21,5');
        expect(value.querySelector('.awc-dec')!.textContent).toBe(',5');
    });
});

afterEach(() => {
    document.body.replaceChildren();
    vi.useRealTimers();
});