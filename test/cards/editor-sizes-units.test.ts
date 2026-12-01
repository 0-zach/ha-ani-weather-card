import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import '../../src/animated-weather-card-editor';

// The text sizes' lists and their custom size in px, and the units' lists, in the weather card's editor and the
// forecast card's: what each choice writes to the card

if (!customElements.get('ha-select')) customElements.define('ha-select', class extends HTMLElement {});

type Editor = HTMLElement & { setConfig(config: object): void; hass: unknown };
const STORE = 'animated-weather-card:editor-all';
const flush = () => new Promise(resolve => setTimeout(resolve, 0));

let editor: Editor;
let sent: Array<Record<string, unknown>>;

async function open(tag: string, config: object): Promise<Editor> {
    localStorage.setItem(STORE, '1');
    editor = document.createElement(tag) as Editor;
    editor.setConfig(config);
    document.body.appendChild(editor);
    await flush();
    sent = [];
    editor.addEventListener('config-changed', e => sent.push({ ...(e as CustomEvent).detail.config }));
    editor.addEventListener('config-changed', e => editor.setConfig((e as CustomEvent).detail.config));
    return editor;
}
const $ = <T extends HTMLElement = HTMLInputElement>(selector: string) => editor.querySelector(selector) as T;
const pick = (id: string, value: string) => $(`#${id}`).dispatchEvent(new CustomEvent('selected', { detail: { value } }));
const type = (id: string, value: string) => { const field = $(`#${id}`); field.value = value; field.dispatchEvent(new Event('change')); };
const shown = (row: string) => $(`[data-row="${row}"]`).hasAttribute('data-open');
const last = () => sent[sent.length - 1];

beforeEach(() => localStorage.removeItem(STORE));
afterEach(() => { editor?.remove(); localStorage.removeItem(STORE); });

const WEATHER = { type: 'custom:animated-weather-card', entity: 'weather.home', show_forecast: true, show_clock: true };

describe('the editors\' text sizes', () => {
    it('offer each size as a list of the named steps and Custom, on the card\'s own size until one is picked', async () => {
        await open('animated-weather-card-editor', WEATHER);
        for (const key of ['temperature_size', 'clock_size', 'condition_size', 'readings_size', 'forecast_size']) {
            const select = $<HTMLElement & { options: Array<{ value: string; label: string }>; value: string }>(`#${key}`);
            expect(select.options.map(o => o.value), key).toEqual(['xsmall', 'small', 'medium', 'large', 'xlarge', 'custom']);
            expect(select.value, key).toBe('medium');
            expect(shown(`${key}_custom`), key).toBe(false);
            // Each step says what it's relative to
            expect(select.options.find(o => o.value === 'medium')!.label, key).toBe('Default (the card\'s own size)');
            expect(select.options.find(o => o.value === 'large')!.label, key).toBe('Large (125% of the default)');
            expect(select.options.find(o => o.value === 'custom')!.label, key).toBe('Custom size in px');
        }
        // The big value's steps reach further down than a line of text's
        const label = (key: string) => $<HTMLElement & { options: Array<{ value: string; label: string }> }>(`#${key}`).options.find(o => o.value === 'xsmall')!.label;
        expect(label('temperature_size')).toBe('Extra small (50% of the default)');
        expect(label('condition_size')).toBe('Extra small (75% of the default)');
    });

    it('write a named step by its name, nothing for the card\'s own, and a size in px for Custom, in a field of its own', async () => {
        await open('animated-weather-card-editor', WEATHER);
        pick('temperature_size', 'large');
        expect(last().temperature_size).toBe('large');
        expect(shown('temperature_size_custom')).toBe(false);
        // Custom starts from the size it had, and shows its field
        pick('temperature_size', 'custom');
        // Large on a temperature the card gives 80 px
        expect(last().temperature_size).toBe(100);
        expect($('#temperature_size_custom').value).toBe('100');
        await flush();
        expect(shown('temperature_size_custom')).toBe(true);
        type('temperature_size_custom', '140');
        expect(last().temperature_size).toBe(140);
        // Kept to its range, and the field says so
        type('temperature_size_custom', '900');
        expect(last().temperature_size).toBe(300);
        expect($('#temperature_size_custom').value).toBe('300');
        type('temperature_size_custom', '5');
        expect(last().temperature_size).toBe(6);
        // Nothing typed writes nothing
        const before = sent.length;
        type('temperature_size_custom', '');
        expect(sent.length).toBe(before);
        // Back to the card's own: the option is gone, and the field with it
        pick('temperature_size', 'medium');
        expect('temperature_size' in last()).toBe(false);
        await flush();
        expect(shown('temperature_size_custom')).toBe(false);
        // The others are their own
        pick('forecast_size', 'xsmall');
        expect(last().forecast_size).toBe('xsmall');
        expect('temperature_size' in last()).toBe(false);
    });

    it('open on what the card has: a step, or a size in px with its field', async () => {
        await open('animated-weather-card-editor', { ...WEATHER, condition_size: 'small', readings_size: 20 });
        expect($<HTMLElement & { value: string }>('#condition_size').value).toBe('small');
        expect($<HTMLElement & { value: string }>('#readings_size').value).toBe('custom');
        expect($('#readings_size_custom').getAttribute('value')).toBe('20');
        expect($('#readings_size_custom').getAttribute('label')).toBe('Readings size (px)');
        expect(shown('readings_size_custom')).toBe(true);
        expect(shown('condition_size_custom')).toBe(false);
    });

    it('give the forecast card its forecast\'s size', async () => {
        await open('animated-forecast-card-editor', { type: 'custom:animated-forecast-card', entity: 'weather.home' });
        pick('forecast_size', 'xlarge');
        expect(last().forecast_size).toBe('xlarge');
        pick('forecast_size', 'custom');
        // Extra large on figures the card gives 15 px
        expect(last().forecast_size).toBe(23);
        type('forecast_size_custom', '18');
        expect(last().forecast_size).toBe(18);
        pick('forecast_size', 'medium');
        expect('forecast_size' in last()).toBe(false);
    });
});

describe('the editors\' units', () => {
    it('are Home Assistant\'s until one is picked, and write nothing for Home Assistant\'s', async () => {
        await open('animated-weather-card-editor', WEATHER);
        // In a section of their own, named for what they are
        expect($('[data-sec="units"]').textContent).toContain('Units');
        expect($('[data-sec="units"] #temperature_unit').getAttribute('label')).toBe('Temperature unit');
        expect($('[data-sec="units"] #wind_speed_unit').getAttribute('label')).toBe('Wind speed unit');
        expect($<HTMLElement & { options: Array<{ label: string }> }>('#temperature_unit').options.map(o => o.label)).toEqual(['Same as Home Assistant', 'Celsius (°C)', 'Fahrenheit (°F)', 'Both (°C and °F)']);
        const temperature = $<HTMLElement & { options: Array<{ value: string }>; value: string }>('#temperature_unit');
        expect(temperature.options.map(o => o.value)).toEqual(['auto', 'C', 'F', 'both']);
        expect(temperature.value).toBe('auto');
        expect($<HTMLElement & { options: Array<{ value: string }> }>('#wind_speed_unit').options.map(o => o.value)).toEqual(['auto', 'km/h', 'mph', 'm/s', 'kn', 'ft/s']);
        pick('temperature_unit', 'F');
        expect(last().temperature_unit).toBe('F');
        pick('wind_speed_unit', 'm/s');
        expect(last()).toMatchObject({ temperature_unit: 'F', wind_speed_unit: 'm/s' });
        pick('temperature_unit', 'both');
        expect(last().temperature_unit).toBe('both');
        pick('temperature_unit', 'auto');
        expect('temperature_unit' in last()).toBe(false);
        pick('wind_speed_unit', 'auto');
        expect('wind_speed_unit' in last()).toBe(false);
    });

    it('offer the forecast card °C or °F, with no both: it has no big temperature', async () => {
        await open('animated-forecast-card-editor', { type: 'custom:animated-forecast-card', entity: 'weather.home', temperature_unit: 'F' });
        const temperature = $<HTMLElement & { options: Array<{ value: string }>; value: string }>('#temperature_unit');
        expect(temperature.options.map(o => o.value)).toEqual(['auto', 'C', 'F']);
        expect(temperature.value).toBe('F');
        pick('wind_speed_unit', 'mph');
        expect(last()).toMatchObject({ temperature_unit: 'F', wind_speed_unit: 'mph' });
    });
});
