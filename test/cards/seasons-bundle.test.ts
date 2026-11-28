import { describe, it, expect, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import '../../src/animated-weather-card';
import { PRESETS, applyPreset } from '../../src/presets';
import type { SeasonsHost } from '../../src/seasons';

type Card = HTMLElement & { setConfig(config: object): void; hass: unknown };
type Views = { AnimatedWeatherCardSeasons?: unknown };

/** Stands in for the seasons bundle: records what the card asks of it */
class FakeOverlay {
    static made: FakeOverlay[] = [];
    updates: string[][] = [];
    paused = 0;
    resumed = 0;
    destroyed = false;
    landed = 0;
    constructor(readonly host: SeasonsHost) { FakeOverlay.made.push(this); }
    update(seasons: readonly string[]) { this.updates.push([...seasons]); }
    pause() { this.paused++; }
    resume() { this.resumed++; }
    land() { this.landed++; }
    destroy() { this.destroyed = true; }
}

const hass = () => ({
    states: {
        'weather.home': { entity_id: 'weather.home', state: 'clear-night', attributes: { temperature: 2, humidity: 55, friendly_name: 'Home', temperature_unit: '°C' } },
        'sun.sun': { entity_id: 'sun.sun', state: 'below_horizon', attributes: { elevation: -20, rising: false } },
    },
    config: { time_zone: 'UTC' },
    locale: { language: 'en', time_zone: 'server' },
    language: 'en',
    localize: () => '',
});

describe('the seasons bundle', () => {
    let card: Card;
    const script = () => document.querySelector('script[src*="animated-weather-card-seasons.js"]');

    async function mount(config: object, { now = '2026-12-10T20:00:00Z', bundle = true, element = 'animated-weather-card' } = {}) {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(now));
        FakeOverlay.made = [];
        if (bundle) (window as unknown as Views).AnimatedWeatherCardSeasons = { attach: (host: SeasonsHost) => new FakeOverlay(host) };
        card = document.createElement(element) as Card;
        card.setConfig({ type: `custom:${element}`, entity: 'weather.home', ...config });
        card.hass = hass();
        document.body.appendChild(card);
        await vi.advanceTimersByTimeAsync(600);
    }

    afterEach(() => {
        card?.remove();
        delete (window as unknown as Views).AnimatedWeatherCardSeasons;
        document.querySelectorAll('script[src*="animated-weather-card-seasons"]').forEach(s => s.remove());
        vi.useRealTimers();
    });

    it('keeps the drawings out of the main bundle', () => {
        const source = readFileSync(join(process.cwd(), 'src/animated-weather-card.ts'), 'utf8');
        expect(source).not.toMatch(/from '\.\/seasons-overlay'/);
        const main = readFileSync(join(process.cwd(), 'animated-weather-card.js'), 'utf8');
        const seasons = readFileSync(join(process.cwd(), 'animated-weather-card-seasons.js'), 'utf8');
        expect(seasons).toContain('awc-sleigh');
        expect(main).not.toContain('awc-sleigh');
    });

    it('is off by default: a card that doesn\'t ask fetches nothing, in December too', async () => {
        await mount({}, { bundle: false });
        expect(script()).toBeNull();
        await mount({ seasonal: 'off' });
        expect(FakeOverlay.made).toHaveLength(0);
    });

    it('is never set by a preset or a stub', () => {
        for (const preset of PRESETS) expect(applyPreset({ entity: 'weather.home' } as never, preset.id)).not.toHaveProperty('seasonal');
        for (const tag of ['animated-weather-card', 'animated-forecast-card']) {
            const stub = (customElements.get(tag) as unknown as { getStubConfig(h: unknown, e: string[], f: string[]): object }).getStubConfig(hass(), ['weather.home'], []);
            expect(stub).not.toHaveProperty('seasonal');
        }
    });

    it('fetches the bundle when the calendar says a season runs, and not out of season', async () => {
        await mount({ seasonal: 'auto' }, { bundle: false });
        expect(script()).not.toBeNull();
        card.remove();
        document.querySelectorAll('script[src*="animated-weather-card-seasons"]').forEach(s => s.remove());
        await mount({ seasonal: 'auto' }, { bundle: false, now: '2026-07-10T20:00:00Z' });
        expect(script()).toBeNull();
    });

    it('shows the calendar\'s seasons, and a season set by name whatever the date', async () => {
        await mount({ seasonal: 'auto' });
        expect(FakeOverlay.made).toHaveLength(1);
        expect(FakeOverlay.made[0].updates.at(-1)).toEqual(['christmas']);
        expect(FakeOverlay.made[0].host.element).toBe(card);
        expect(FakeOverlay.made[0].host.night()).toBe(true);
        expect(FakeOverlay.made[0].host.date()).toEqual({ month: 12, day: 10, hour: 20, minute: 0 });
        card.remove();
        await mount({ seasonal: 'new_year' }, { now: '2026-07-10T20:00:00Z' });
        expect(FakeOverlay.made[0].updates.at(-1)).toEqual(['new_year']);
    });

    it('follows the calendar as the minutes pass: the new year arrives, and leaves', async () => {
        await mount({ seasonal: 'auto' }, { now: '2026-12-31T23:53:00Z' });
        const overlay = FakeOverlay.made[0];
        expect(overlay.updates.at(-1)).toEqual(['christmas']);
        await vi.advanceTimersByTimeAsync(3 * 60_000);
        expect(overlay.updates.at(-1)).toEqual(['christmas', 'new_year']);
        await vi.advanceTimersByTimeAsync(26 * 60_000);
        expect(overlay.updates.at(-1)).toEqual(['christmas']);
    });

    it('keeps its lights and its snow through a new condition, and takes down only what was crossing the sky', async () => {
        await mount({ seasonal: 'christmas' });
        const [overlay] = FakeOverlay.made;
        const before = overlay.updates.length;
        const next = hass();
        next.states['weather.home'] = { ...next.states['weather.home'], state: 'snowy' };
        card.hass = next;
        await vi.advanceTimersByTimeAsync(600);
        expect(FakeOverlay.made).toHaveLength(1);
        expect(overlay.destroyed).toBe(false);
        expect(overlay.landed).toBeGreaterThan(0);
        expect(overlay.updates.length).toBeGreaterThan(before);
    });

    it('takes everything down when the card leaves', async () => {
        await mount({ seasonal: 'christmas' });
        const overlay = FakeOverlay.made[0];
        card.remove();
        expect(overlay.destroyed).toBe(true);
    });

    it('has no seasons on the forecast card', async () => {
        await mount({ seasonal: 'christmas' }, { element: 'animated-forecast-card' });
        expect(FakeOverlay.made).toHaveLength(0);
    });
});
